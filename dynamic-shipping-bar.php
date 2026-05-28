<?php
/**
 * Plugin Name:       Dynamic Shipping Bar Plugin for WooCommerce
 * Description:       Plugin to display a shipping bar to customers informing them
 * 										that free shipping is available.
 * Version:           1.0.0
 * Requires at least: 6.8
 * Requires PHP:      7.4
 * Author:            James L. Lendrem
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       dynamic-shipping-bar
 *
 * @package DynamicShippingBar
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Registers the block(s) metadata from the `blocks-manifest.php` and registers the block type(s)
 * based on the registered block metadata. Behind the scenes, it registers also all assets so they can be enqueued
 * through the block editor in the corresponding context.
 *
 * @see https://make.wordpress.org/core/2025/03/13/more-efficient-block-type-registration-in-6-8/
 * @see https://make.wordpress.org/core/2024/10/17/new-block-type-registration-apis-to-improve-performance-in-wordpress-6-7/
 */
function create_block_dynamic_shipping_bar_block_init() {
	wp_register_block_types_from_metadata_collection( __DIR__ . '/build', __DIR__ . '/build/blocks-manifest.php' );
}

add_action( 'init', 'create_block_dynamic_shipping_bar_block_init' );

function add_minicart_dependency_to_shipping_block($settings, $metadata) {

	if ( !array_key_exists('name', $metadata) || $metadata['name'] !== 'create-block/dynamic-shipping-bar' ) {
		return $settings;
	}

	if (empty($settings['view_script_handles'])) {
		return $settings;
	}

	foreach ($settings['view_script_handles'] as $handle) {

		global $wp_scripts;

		if (array_key_exists($handle, $wp_scripts->registered)) {
			$wp_scripts->registered[$handle]->deps[] = 'wc-blocks-data-store';
		}

	}

	return $settings;

}

add_action( 'block_type_metadata_settings', 'add_minicart_dependency_to_shipping_block', 10, 2);

/**
 * Adds a nonce for REST API Integration
 */
function inject_shipping_bar_nonce() {
	$script_handle = 'create-block-dynamic-shipping-bar-view-script';

	wp_localize_script(
		$script_handle,
		'shippingBarData',
		array(
			'restUrl' => esc_url_raw(rest_url( 'wp/v2/block-renderer/create-block/dynamic-shipping-bar' )),
			'currency' => get_woocommerce_currency(),
			'nonce' => wp_create_nonce( 'wp_rest' ),
		)
	);
}

add_action( 'wp_enqueue_scripts', 'inject_shipping_bar_nonce' );

add_action( 'admin_enqueue_scripts', function() {

  $script_handle = 'create-block-dynamic-shipping-bar-editor-script';

  $config_data = array(
    'defaultCurrency' => get_woocommerce_currency(),
    'currencySymbol' => html_entity_decode(get_woocommerce_currency_symbol()),
    'shopLocation' => WC()->countries->get_base_country(),
  );

  $inline_javascript ='window.dynamicShippingBarGlobalData = ' . json_encode($config_data) . ';';

  wp_add_inline_script($script_handle, $inline_javascript, 'before');

});

add_action('rest_api_init', 'register_dynamic_shipping_bar_endpoint');

function register_dynamic_shipping_bar_endpoint() {
	register_rest_route('dynamic-shipping-bar/v1', '/data', [
		'methods' => 'GET',
		'callback' => 'get_dynamic_shipping_bar_away_message',
		'permission_callback' => '__return_true',
	]);
}

/**
 *
 *
 * Returns the away message for the shipping bar
 */
function get_dynamic_shipping_bar_away_message($request) {

	$amount = $request->get_param('amount');
	$template = $request->get_param('template');

	$template = urldecode($template);

	$template = sanitize_text_field($template);
	$amount = intval($amount);
	$amount = $amount / 100;

	$message = sprintf( __($template, 'dynamic-shipping-bar'), wc_price($amount) );

	return [
		'success' => true,
		'message' => $message,
	];
}

function dynamic_shipping_get_current_currency() {

	if (class_exists('WooCommerce') && !!WC()->cart ) {
			$current_currency = get_woocommerce_currency();
			return $current_currency;
	}

	if (array_key_exists('currency', $_GET)) {
		return $_GET['currency'];
	}

	return false;

}

function dynamic_shipping_get_subtotal() {

	if (class_exists('WooCommerce') && !!WC()->cart ) {
		$cart_subtotal = WC()->cart->get_subtotal();
		return $cart_subtotal;
	}

	if (!array_key_exists('subtotal', $_GET)) {
		return false;
	}

	$subtotal = $_GET['subtotal'];
	$subtotal = intval($subtotal);
	$subtotal = $subtotal / 100;

	return $subtotal;

}

