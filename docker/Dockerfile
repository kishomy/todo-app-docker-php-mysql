FROM php:8.2-apache

# Install PDO MySQL extension and OpCache
RUN docker-php-ext-install pdo pdo_mysql opcache

# Enable OpCache
RUN docker-php-ext-enable opcache

# Enable Apache mod_rewrite
RUN a2enmod rewrite

# Set working directory
WORKDIR /var/www/html

# Copy application source
COPY . /var/www/html/

# Copy custom Apache config
COPY docker/apache.conf /etc/apache2/sites-available/000-default.conf

# Copy OpCache config
COPY docker/opcache.ini /usr/local/etc/php/conf.d/opcache.ini

