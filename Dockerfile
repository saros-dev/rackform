FROM busybox:1.37.0-musl
WORKDIR /www
COPY dist/ ./
USER 65534:65534
EXPOSE 8080
HEALTHCHECK --interval=10s --timeout=3s --start-period=3s --retries=3 CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:8080/index.html"]
CMD ["httpd", "-f", "-p", "8080", "-h", "/www"]
