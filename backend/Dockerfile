FROM python:3.12-slim-bookworm AS build
ENV PIP_NO_CACHE_DIR=1 PIP_DISABLE_PIP_VERSION_CHECK=1
WORKDIR /app
COPY requirements.txt .
RUN pip install --prefix=/install -r requirements.txt

FROM python:3.12-slim-bookworm
ENV PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1
WORKDIR /app
COPY --from=build /install /usr/local
COPY . .
# Placeholder values exist only for this command; they are not stored in the image.
RUN \
    DJANGO_SECRET_KEY=build LEAD_API_TOKEN=build REVALIDATE_SECRET=build POSTGRES_HOST=x POSTGRES_DB=x POSTGRES_USER=x POSTGRES_PASSWORD=x python manage.py collectstatic --noinput \
 && useradd --system --create-home --uid 10001 app \
 && install -d -o app -g app /app/media
USER app
EXPOSE 8000
HEALTHCHECK --interval=15s --timeout=5s --start-period=20s --retries=5 \
  CMD ["python", "-c", "import urllib.request; urllib.request.urlopen('http://localhost:8000/health/ready/', timeout=4)"]
# Before the web server: the CMS's cache table, and its first content when the CMS is still empty (both safe to repeat).
CMD ["sh", "-c", "python manage.py createcachetable && python manage.py cms_first_run && exec gunicorn backend.wsgi:application --bind 0.0.0.0:8000 --workers 2 --access-logfile -"]
