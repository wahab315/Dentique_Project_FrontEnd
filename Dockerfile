## Builder
FROM node:20-alpine AS builder

WORKDIR /home/app

ARG ENV
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_BACKEND_URL
ARG NEXT_PUBLIC_EMAIL_URL
ARG NEXT_PUBLIC_EMAIL_TO
ARG NEXT_PUBLIC_BOOKINGS_ID
ARG NEXT_PUBLIC_BOOKINGS_SERVICE_ID
ARG NEXT_PUBLIC_UTILS_URL
ARG NEXT_PUBLIC_TIMEZONE


COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run ci:format
RUN npm run ci:lint

RUN echo "NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL" > .env && \
  echo "NEXT_PUBLIC_BACKEND_URL=$NEXT_PUBLIC_BACKEND_URL" >> .env && \
  echo "NEXT_PUBLIC_EMAIL_URL=$NEXT_PUBLIC_EMAIL_URL" >> .env && \
  echo "NEXT_PUBLIC_EMAIL_TO=$NEXT_PUBLIC_EMAIL_TO" >> .env && \
  echo "NEXT_PUBLIC_BOOKINGS_ID=$NEXT_PUBLIC_BOOKINGS_ID" >> .env && \
  echo "NEXT_PUBLIC_BOOKINGS_SERVICE_ID=$NEXT_PUBLIC_BOOKINGS_SERVICE_ID" >> .env && \
  echo "NEXT_PUBLIC_UTILS_URL=$NEXT_PUBLIC_UTILS_URL" >> .env && \
  echo "NEXT_PUBLIC_TIMEZONE=$NEXT_PUBLIC_TIMEZONE" >> .env

RUN npm run build

RUN if [ "$ENV" = "prd" ]; then \
  ACCESS_POLICY="Allow"; \
  else \
  ACCESS_POLICY="Disallow"; \
  fi && \
  echo "User-agent: *" > out/robots.txt && \
  echo "$ACCESS_POLICY: /" >> out/robots.txt && \
  echo "Host: $NEXT_PUBLIC_SITE_URL" >> out/robots.txt && \
  echo "Sitemap: $NEXT_PUBLIC_SITE_URL/sitemap.xml" >> out/robots.txt

## Runner
FROM alpine:3.19 AS runner

ARG NEXT_PUBLIC_SITE_URL

COPY --from=builder /home/app/redirects.txt /redirects.txt

RUN apk --no-cache add apache2 openssh-server vim curl wget tcptraceroute openrc && \
  mkdir -p /var/www/localhost/htdocs && \
  chown -R apache:apache /var/www/localhost/htdocs && \
  chmod -R 755 /var/www/localhost/htdocs && \
  sed -i 's/User apache/User apache/g' /etc/apache2/httpd.conf && \
  sed -i 's/Group apache/Group apache/g' /etc/apache2/httpd.conf && \
  echo "ServerName localhost" >> /etc/apache2/httpd.conf && \
  echo "LoadModule rewrite_module modules/mod_rewrite.so" >> /etc/apache2/httpd.conf && \
  echo "RewriteEngine On" >> /etc/apache2/httpd.conf && \
  cat redirects.txt >> /etc/apache2/httpd.conf && \
  echo "RewriteCond %{REQUEST_URI} !-d" >> /etc/apache2/httpd.conf && \
  echo "RewriteRule ^(.*)/$ $NEXT_PUBLIC_SITE_URL\$1 [L,R=301]" >> /etc/apache2/httpd.conf && \
  echo "RewriteCond %{REQUEST_URI} !^/sitemap\.xml$" >> /etc/apache2/httpd.conf && \
  echo "RewriteCond %{REQUEST_FILENAME} !-f" >> /etc/apache2/httpd.conf && \
  echo "RewriteCond %{REQUEST_FILENAME} !-d" >> /etc/apache2/httpd.conf && \
  echo "RewriteCond %{REQUEST_URI} !\.(css|js|json|gif|jpg|jpeg|png|gif|woff|woff2|eot|ttf|otf|ico|svg|txt|webp|pdf|avif)$" >> /etc/apache2/httpd.conf && \
  echo "RewriteRule ^(.*)$ %{REQUEST_FILENAME}.html [L]" >> /etc/apache2/httpd.conf && \
  echo "RewriteRule ^/?$ /index.html [L]" >> /etc/apache2/httpd.conf && \
  echo "root:Docker!" | chpasswd && \
  ssh-keygen -A

COPY --from=builder /home/app/out /var/www/localhost/htdocs/
COPY --from=builder /home/app/public/sitemap.xml /var/www/localhost/htdocs/sitemap.xml
COPY --from=builder /home/app/ssh/sshd_config /etc/ssh/.
COPY --from=builder /home/app/ssh/start.sh start.sh

RUN chmod +x ./start.sh

EXPOSE 80 2222

CMD ./start.sh

# docker build --build-arg ENV="dev" `
# --build-arg NEXT_PUBLIC_SITE_URL="" `
# --build-arg NEXT_PUBLIC_BACKEND_URL="" `
# --build-arg NEXT_PUBLIC_EMAIL_URL="" `
# --build-arg NEXT_PUBLIC_EMAIL_TO="" `
# --build-arg NEXT_PUBLIC_BOOKINGS_ID="" `
# --build-arg NEXT_PUBLIC_BOOKINGS_SERVICE_ID="" `
# --build-arg NEXT_PUBLIC_UTILS_URL="" `
# --build-arg NEXT_PUBLIC_TIMEZONE="" `
# -t swa:alpine-3.19 --no-cache .

# docker run -d -p 80:80 swa:alpine-3.19