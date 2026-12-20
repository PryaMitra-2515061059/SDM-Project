FROM dunglas/frankenphp:1-php8.4-alpine

WORKDIR /app

# Ekstensi PDO MySQL untuk koneksi ke database eksternal.
RUN install-php-extensions pdo_mysql

# Salin aplikasi PHP dari repository.
COPY . /app

# Konfigurasi web server FrankenPHP/Caddy.
COPY Caddyfile /etc/caddy/Caddyfile

ENV PORT=80

CMD ["frankenphp", "run", "--config", "/etc/caddy/Caddyfile"]
