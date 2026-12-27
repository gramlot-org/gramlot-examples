"""Print only the resources of the isolated trial. No registry or external service."""
import json

items = [dict(apiVersion="v1", kind="Service", metadata=dict(name="primary"),
              spec=dict(selector=dict(app="primary"), ports=[
                  dict(name="kbus", port=9443), dict(name="http", port=8198)]))]
for role, code in (("primary", None), ("gallery", "galleries"), ("mobile", "mobile_application")):
    labels = dict(app=role)
    env = {}
    if role != "mobile":
        env["GRAMLOT_EDITORIAL_KEYS"] = "*"
    else:
        env["GRAMLOT_IMMUTABLE_CATALOG"] = "1"
    if code:
        args = ["python", "-m", "kajenn.remote", "--wait"]
        env.update(KAJENN_KBUS_PARENT=f"wss://{code}@primary:9443/kbus",
                   KAJENN_KBUS_OPTIONS=json.dumps(dict(cafile="/credentials/ca.pem")),
                   KAJENN_WORKER_CREDENTIAL_FILE="/credentials/credential",
                   KAJENN_WORKER_PROBE_PORT="8081")
        probe = dict(httpGet=dict(path="/ready", port=8081))
    else:
        args = ["python", "-m", "uvicorn", "site198:app", "--host", "0.0.0.0", "--port", "8198",
                "--no-access-log", "--lifespan", "on"]
        probe = dict(tcpSocket=dict(port=9443))
    container = dict(name=role, image="gallery198:a", imagePullPolicy="Never", command=args,
                     env=[dict(name=k, value=v) for k,v in env.items()],
                     readinessProbe=dict(**probe, periodSeconds=2, timeoutSeconds=2),
                     volumeMounts=[dict(name="credentials", mountPath="/credentials", readOnly=True)],
                     resources=dict(requests=dict(cpu="100m", memory="128Mi"),
                                    limits=dict(memory="512Mi")))
    pod = dict(automountServiceAccountToken=False, terminationGracePeriodSeconds=10,
               containers=[container], volumes=[dict(name="credentials", secret=dict(secretName=role))])
    spec = dict(replicas=1, strategy=dict(type="Recreate"), selector=dict(matchLabels=labels),
                template=dict(metadata=dict(labels=labels), spec=pod))
    items.append(dict(apiVersion="apps/v1", kind="Deployment", metadata=dict(name=role), spec=spec))
print(json.dumps(dict(apiVersion="v1", kind="List", items=items)))
