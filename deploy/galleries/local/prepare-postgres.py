"""Prepare the local Docker Invoice XL copy and its gallery readers."""
import fcntl
import os
from pathlib import Path
import secrets
import subprocess
import tempfile
import time

DB = "test_invoice_pg_xl"
NETWORK = "gramlot-04-local"
SERVER = "gramlot-04-postgres"
DATA_VOLUME = "gramlot-04-local-pgdata"
IMAGE = "postgres:17"
PRIVATE = Path("/tmp/gramlot-04-local-db").resolve()
READERS = {"node": 1000, "python": 10001, "rust": 1000}
TABLES = ["invc.invc_" + table for table in ("state", "customer", "invoice", "product", "invoice_row")]


def docker(*args, **kwargs):
    return subprocess.run(["docker", *args], check=True, **kwargs)


def output(*args):
    return docker(*args, capture_output=True, text=True).stdout.strip()


def admin_sql(sql):
    return docker("exec", "-i", SERVER, "psql", "-XAtq", "-v", "ON_ERROR_STOP=1",
                  "-U", "postgres", "-d", DB, input=sql, text=True, stdout=subprocess.PIPE).stdout.strip()


def ensure_server():
    endpoint = os.environ.get("DOCKER_HOST") or output("context", "inspect", "--format", "{{.Endpoints.docker.Host}}")
    if not endpoint.startswith("unix://"):
        raise SystemExit("Select the local Docker Engine before preparing the Invoice copy.")
    docker("volume", "create", DATA_VOLUME, stdout=subprocess.DEVNULL)
    if NETWORK not in output("network", "ls", "--format", "{{.Name}}").splitlines():
        docker("network", "create", NETWORK, stdout=subprocess.DEVNULL)
    bootstrap = PRIVATE / "bootstrap-password"
    if SERVER in output("ps", "-a", "--format", "{{.Names}}").splitlines():
        source = output("inspect", "--format",
                        '{{range .Mounts}}{{if eq .Destination "/var/lib/postgresql/data"}}{{.Name}}{{end}}{{end}}', SERVER)
        if source != DATA_VOLUME or not bootstrap.is_file():
            raise SystemExit("The existing PostgreSQL container does not match this preview.")
        if output("inspect", "--format", "{{.State.Running}}", SERVER) != "true":
            docker("start", SERVER, stdout=subprocess.DEVNULL)
    else:
        if not bootstrap.exists():
            bootstrap.write_text(secrets.token_urlsafe(48) + "\n")
            # initdb reads this file as uid 999. Only the owner can traverse PRIVATE.
            bootstrap.chmod(0o444)
        docker("run", "-d", "--name", SERVER, "--network", NETWORK,
               "--mount", f"type=volume,src={DATA_VOLUME},dst=/var/lib/postgresql/data",
               "--mount", f"type=bind,src={bootstrap},dst=/run/local-bootstrap/password,readonly",
               "-e", "POSTGRES_PASSWORD_FILE=/run/local-bootstrap/password", "-e", "POSTGRES_DB=" + DB,
               IMAGE, stdout=subprocess.DEVNULL)
    for _ in range(120):
        probe = subprocess.run(["docker", "exec", SERVER, "pg_isready", "-h", "127.0.0.1", "-U", "postgres", "-d", DB],
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        if probe.returncode == 0:
            return
        time.sleep(0.5)
    raise RuntimeError("Local PostgreSQL did not start")


def restore_invoice():
    if admin_sql("SELECT to_regnamespace('invc') IS NOT NULL") == "t":
        return
    with tempfile.TemporaryFile(dir=PRIVATE) as archive:
        subprocess.run(["pg_dump", "--host=/tmp", "--dbname=" + DB, "--schema=invc", "--format=custom",
                        "--no-owner", "--no-acl"], stdout=archive, check=True)
        archive.seek(0)
        docker("exec", "-i", SERVER, "pg_restore", "--exit-on-error", "--single-transaction", "--no-owner",
               "--no-acl", "-U", "postgres", "-d", DB, stdin=archive)


def prepare_reader(name, uid):
    role = f"gramlot_{name}_reader"
    pgpass = PRIVATE / (name + ".pgpass")
    exists = admin_sql(f"SELECT EXISTS (SELECT 1 FROM pg_roles WHERE rolname='{role}')") == "t"
    if not pgpass.exists():
        if exists:
            raise SystemExit(f"Missing local credential for existing role {role}.")
        password = secrets.token_hex(40)
        pgpass.write_text(f"{SERVER}:5432:{DB}:{role}:{password}\n")
    if not exists:
        password = pgpass.read_text().strip().split(":")[-1]
        if len(password) != 80 or any(ch not in "0123456789abcdef" for ch in password):
            raise SystemExit(f"Unexpected format for generated {name} credential.")
        admin_sql(f"""BEGIN;
            CREATE ROLE {role} LOGIN PASSWORD '{password}';
            GRANT CONNECT ON DATABASE {DB} TO {role};
            GRANT USAGE ON SCHEMA invc TO {role};
            GRANT SELECT ON TABLE {', '.join(TABLES)} TO {role};
            ALTER ROLE {role} IN DATABASE {DB} SET default_transaction_read_only=on;
            COMMIT;""")
    volume = f"gramlot-04-local-{name}-pgpass"
    docker("volume", "create", volume, stdout=subprocess.DEVNULL)
    docker("run", "--rm", "--network", "none", "--mount", f"type=bind,src={pgpass},dst=/source/pass,readonly",
           "--mount", f"type=volume,src={volume},dst=/target", "--entrypoint", "sh", IMAGE,
           "-ec", f"umask 077; cat /source/pass > /target/pass.new; chown {uid}:{uid} /target/pass.new; mv /target/pass.new /target/postgres.pgpass")
    if name == "rust":
        # rust-postgres takes a connection string. Keep it in the reader's private volume.
        docker("run", "--rm", "--network", "none", "--mount", f"type=volume,src={volume},dst=/target",
               "--entrypoint", "sh", IMAGE, "-ec",
               "umask 077; IFS=: read -r host port db role password < /target/postgres.pgpass; "
               "printf 'host=%s port=%s dbname=%s user=%s password=%s' "
               '"$host" "$port" "$db" "$role" "$password" > /target/dsn.new; '
               f"chown {uid}:{uid} /target/dsn.new; mv /target/dsn.new /target/asqueel.dsn")
    result = output("run", "--rm", "--network", NETWORK, "--user", str(uid),
                    "--mount", f"type=volume,src={volume},dst=/run/pgpass,readonly",
                    "-e", "PGPASSFILE=/run/pgpass/postgres.pgpass", "--entrypoint", "psql", IMAGE,
                    "-XAt", "-h", SERVER, "-U", role, "-d", DB, "-c", """
                    SELECT current_setting('transaction_read_only'), count(*),
                      has_any_column_privilege('invc.invc_customer','UPDATE') FROM invc.invc_invoice_row""")
    if result != "on|410429|f":
        raise RuntimeError(f"{role}: expected the read-only XL fixture with 410429 invoice rows, received {result}")
    print(f"{role}: authenticated, 410429 rows, read-only")


if __name__ == "__main__":
    os.umask(0o077)
    PRIVATE.mkdir(mode=0o700, exist_ok=True)
    with (PRIVATE / "prepare.lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        ensure_server()
        restore_invoice()
        for name, uid in READERS.items():
            prepare_reader(name, uid)
