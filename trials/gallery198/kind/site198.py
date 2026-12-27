"""One front end, no workers spawned inside this pod."""
from genro_bag.resolvers import FileResolver
from gramlot_examples.kajenn_gallery import WorkerSite
from kajenn import AsgiServer


class ClusterSite(WorkerSite):
    prepared_credentials = {code: FileResolver("/credentials/" + code)
                            for code in ("galleries", "mobile_application")}

    def server_section(self, cfg):
        cfg.server(shutdown_timeout_seconds=5).kbus(
            address="wss://0.0.0.0:9443/kbus", certfile="/credentials/tls.crt",
            keyfile="/credentials/tls.key")


app = AsgiServer(config=ClusterSite)
