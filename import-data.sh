#!/bin/bash

# Check if the importer is installed, if not, install it
if ! wp-env run cli wp plugin is-active wordpress-importer &> /dev/null; then
    echo "Installing WordPress Importer..."
    wp-env run cli wp plugin install wordpress-importer --activate
fi

# Check if there are already products in the database
PRODUCT_COUNT=$(wp-env run cli wp post list --post_type=product --format=count)

if [ "$PRODUCT_COUNT" -eq 0 ]; then
    echo "Importing WooCommerce Sample Products..."
    wp-env run cli wp import wp-content/plugins/woocommerce/sample-data/sample_products.xml --authors=create
    echo "Sample data successfully imported!"
else
    echo "Products already exist ($PRODUCT_COUNT found). Skipping sample data import."
fi
