# syntax=docker/dockerfile:1
# The landing page as an image: plain static files served by nginx as a non-root user on port 8080.
# HTTPS and the www redirect belong to the proxy in front (nginx on main-server). Drafts stay out (.dockerignore).
FROM nginxinc/nginx-unprivileged:1.30.6-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --exclude=deploy --chown=root:root . /usr/share/nginx/html
EXPOSE 8080
