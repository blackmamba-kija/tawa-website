FROM node:22-bookworm-slim AS frontend
WORKDIR /build
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY frontend/ .
ARG CMS_URL
RUN VITE_API_BASE_URL=/api/ VITE_API_MEDIA_URL= VITE_CMS_URL="$CMS_URL" npm run build

FROM php:8.3-fpm-bookworm AS app
RUN apt-get update && apt-get install -y --no-install-recommends libonig-dev libpq-dev unzip && docker-php-ext-install mbstring pdo_mysql pdo_pgsql opcache && find /var/lib/apt/lists -mindepth 1 -delete
COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer
WORKDIR /app
COPY backend/ .
COPY backend/public/.user.ini /usr/local/etc/php/conf.d/tawa.ini
COPY docker/start-app.sh /usr/local/bin/start-app
RUN chmod +x /usr/local/bin/start-app && mkdir -p storage/app/public storage/app/private storage/logs storage/framework/cache/data storage/framework/sessions storage/framework/views bootstrap/cache && chown -R www-data:www-data storage bootstrap/cache && COMPOSER_ALLOW_SUPERUSER=1 composer install --no-dev --no-interaction --prefer-dist --optimize-autoloader
CMD ["start-app"]

FROM nginx:stable-bookworm AS web
COPY docker/nginx.container.conf /etc/nginx/conf.d/default.conf
COPY docker/laravel.conf /etc/nginx/laravel.conf
COPY --from=frontend /build/dist /srv/frontend
COPY backend/public/ /app/public/
