"""Preserve HTTPS only from the host running the gallery proxy."""
import os
from pathlib import Path
import socket
import struct
import sys


def trust_container_proxy():
    """Trust forwarded HTTPS only from this container's host gateway."""
    routes = Path('/proc/net/route').read_text().splitlines()[1:]
    gateways = [socket.inet_ntoa(struct.pack('<I', int(row.split()[2], 16)))
                for row in routes if row.split()[1] == '00000000']
    if len(gateways) != 1:
        raise RuntimeError('Expected one Docker default gateway for the HTTPS proxy')
    os.environ['FORWARDED_ALLOW_IPS'] = '127.0.0.1,' + gateways[0]


if __name__ == "__main__":
    trust_container_proxy()
    os.execvp(sys.argv[1], sys.argv[1:])
