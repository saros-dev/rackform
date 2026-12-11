FROM python:3.13-alpine
WORKDIR /app
COPY backend/ ./backend/
COPY dist/ ./dist/
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
USER 65534:65534
EXPOSE 8080
HEALTHCHECK --interval=10s --timeout=3s --start-period=3s --retries=3 CMD python -c "from urllib.request import urlopen; urlopen('http://127.0.0.1:8080/api/catalog',timeout=2).close()"
CMD ["python", "backend/server.py"]
