FROM python:3.15.3-slim@sha256:0f67aa500f18586fe4e9bb124c4431661e28e5254fddab76027fc8b8fc751b8a
WORKDIR /app
COPY requirements.txt .
RUN python -m pip install --no-cache-dir -q -r requirements.txt && python -m pip check
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PYTHONPATH=/app/src GRAMLOT_GALLERY_SHARED=/app/shared GRAMLOT_SITE_ICON_DIRECTORY=/tmp/icons
COPY src /app/src
COPY shared /app/shared
COPY site198.py .
LABEL org.opencontainers.image.title="Gallery #198 disposable kind trial"
