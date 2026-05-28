<?php
/**
 * Renders the shipping bar block on pages that it is available
 *
 * The following variables are exposed to the file:
 *     $attributes (array): The block attributes.
 *     $content (string): The block default content.
 *     $block (WP_Block): The block instance.
 *
 * @var array   $attributes The block attributes matching block.json
 * @var string  $content The block interior content (empty)
 * @var WP_Block $block The full instance of the block class.
 *
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */

$target_amount = array_key_exists('shippingTarget', $attributes) ? intval($attributes['shippingTarget']) : 50;
$custom_message = array_key_exists('barMessage', $attributes) ? $attributes['barMessage']
  : __( "Free shipping on orders over {price}!", 'dynamic-shipping-bar');

$show_amount_from = array_key_exists('showAmountFrom', $attributes) && $attributes['showAmountFrom'];
$show_unlocked_message = array_key_exists('showUnlockedMessage', $attributes) && $attributes['showUnlockedMessage'];

$custom_away_message = array_key_exists('awayMessage', $attributes) ? $attributes['awayMessage']
  : "You are {value} away!";

$custom_away_message = str_replace('{value}', '%s', $custom_away_message);

$background = array_key_exists('backgroundColour', $attributes) ? $attributes['backgroundColour']
  : "#000";
$foreground = array_key_exists('foregroundColour', $attributes) ? $attributes['foregroundColour']
  : "#fff";


$current_currency = dynamic_shipping_get_current_currency();


if (!$current_currency) {
	return;
}

$display_target = $target_amount;

// Todo: Add in ability to convert currencies when using multiple currencies.
/*if ($current_currency !== 'GBP' && function_exists('apply_filters')) {
    $display_target = apply_filters( 'woocommerce_currency_converter', $target_amount, 'GBP', $current_currency);
}*/

$cart_subtotal = dynamic_shipping_get_subtotal();

if ($cart_subtotal === false) {
	return;
}

/* Make sure WooCommerce and the Cart are available for the block */
if (! class_exists('WooCommerce') || null === WC()->cart) {
    return;
}

$amount_left = $display_target - $cart_subtotal;

$progress_percentage = 0;

if ($display_target > 0) {
	$progress_percentage = min(($cart_subtotal / $display_target), 1) * 100;
}

$final_away_message = sprintf( __($custom_away_message, 'dynamic-shipping-bar'), wc_price($amount_left) );

$show_progress_bar = array_key_exists('showProgressBar', $attributes) ? $attributes['showProgressBar'] : false;


$progress_bar_height = array_key_exists('progressBarHeight', $attributes) ? intval($attributes['progressBarHeight']) : 20;
$progress_bar_background_colour = array_key_exists('progressBarBGColour', $attributes) ? $attributes['progressBarBGColour'] : "#fafafa";

$progress_bar_padding = array_key_exists('progressBarPadding', $attributes) ? $attributes['progressBarPadding'] : [
	"top" => "0px",
	"right" => "0px",
	"bottom" => "0px",
	"left" => "0px",
];

$progress_bar_margin = array_key_exists('progressBarMargin', $attributes) ? $attributes['progressBarMargin'] : [
	"top" => "0px",
	"right" => "0px",
	"bottom" => "0px",
	"left" => "0px",
];

$progress_bar_outer_radius = array_key_exists('progressBarOuterRadius', $attributes) ? $attributes['progressBarOuterRadius'] : [
	"topRight" => 0,
	"topLeft" => 0,
	"bottomRight" => 0,
	"bottomLeft" => 0,
];

$progress_bar_inner_radius = array_key_exists('progressBarInnerRadius', $attributes) ? $attributes['progressBarInnerRadius'] : [
	"topRight" => 0,
	"topLeft" => 0,
	"bottomRight" => 0,
	"bottomLeft" => 0,
];

$progress_bar_fill_colour = array_key_exists('progressBarFillColour', $attributes) ? $attributes['progressBarFillColour'] : "#000";
$complete_message = array_key_exists('unlockedMessage', $attributes) ? $attributes['unlockedMessage'] : __("Congratulations! You have unlocked free shipping");

function convertStylesArrayToStyle($styles_array) {

	$styles = "";

	foreach ($styles_array as $key => $value) {
		$styles .= $key . ":" . $value . ";";
	}

	return $styles;

}

$progress_bar_container_styles = [
	"width" => "100%",
	"box-sizing" => "border-box",
	"height" => $progress_bar_height . "px",
	"padding-left" => $progress_bar_padding["left"],
	"padding-right" => $progress_bar_padding["right"],
	"padding-top" => $progress_bar_padding["top"],
	"padding-bottom" => $progress_bar_padding["bottom"],
	"margin-top" => $progress_bar_margin["top"],
	"margin-bottom" => $progress_bar_margin["bottom"],
];

$progress_bar_styles = [
	"width" => "100%",
	"height" => "100%",
	"background-color" =>  $progress_bar_background_colour,
	"padding" => 0,
	"border-top-left-radius" => $progress_bar_outer_radius['topLeft'] . 'px',
	"border-top-right-radius" => $progress_bar_outer_radius['topRight'] . 'px',
	"border-bottom-left-radius" => $progress_bar_outer_radius['bottomLeft'] . 'px',
	"border-bottom-right-radius" => $progress_bar_outer_radius['bottomRight'] . 'px',
	"overflow" => "hidden",
];

$progress_bar_inner_styles = [
		"width" => $progress_percentage . "%",
		"height" => "100%",
		"background-color" => $progress_bar_fill_colour,
		"border-top-left-radius" => $progress_bar_inner_radius['topLeft'] . 'px',
		"border-top-right-radius" => $progress_bar_inner_radius['topRight'] . 'px',
		"border-bottom-left-radius" => $progress_bar_inner_radius['bottomLeft'] . 'px',
		"border-bottom-right-radius" => $progress_bar_inner_radius['bottomRight'] . 'px',
		"overflow" => "hidden",
];


$progress_bar_container_styles = convertStylesArrayToStyle($progress_bar_container_styles);
$progress_bar_styles = convertStylesArrayToStyle($progress_bar_styles);
$progress_bar_inner_styles = convertStylesArrayToStyle($progress_bar_inner_styles);


$main_banner_args = [
	"custom_message" => $custom_message,
	"display_target" => $display_target,
	"show_amount_from" => $show_amount_from,
	"amount_from_message" => $final_away_message,
	"show_progress_bar" => $show_progress_bar,
	"progress_bar_container_styles" => $progress_bar_container_styles,
	"progress_bar_styles" => $progress_bar_styles,
	"progress_bar_inner_styles" => $progress_bar_inner_styles,
];

$complete_banner_args = [
	"custom_message" => $complete_message,
];

function getCompleteBanner($args) {

	ob_start(); ?>
	<strong class="complete-banner"><?= $args['custom_message']; ?></strong>
	<?php
	$complete_banner = ob_get_clean();
	return $complete_banner;
}

function getMainBanner($args) {

	$price = wc_price($args['display_target']);

	ob_start();
	$custom_message = str_replace("{price}", $price, $args['custom_message']);
	?>

	<div class="main-banner" >
		<strong><?= $custom_message; ?></strong>
		<?php if ($args['show_amount_from']): ?>
			<span class="away-from-message"><?= $args['amount_from_message']; ?></span>
		<?php endif; ?>

		<?php if ($args['show_progress_bar']): ?>
			<div class="progress-bar" style="<?= $args['progress_bar_container_styles']; ?>">
				<div style="<?= $args['progress_bar_styles']; ?>">
					<div class="progress-bar__inner" style="<?= $args['progress_bar_inner_styles']; ?>"></div>
				</div>
			</div>
		<?php endif; ?>

	</div>

	<?php

	$main_banner = ob_get_clean();
	return $main_banner;

}

$main_banner = getMainBanner($main_banner_args);
$complete_banner = getCompleteBanner($complete_banner_args);

$is_complete = $amount_left < 0;

$custom_classes = array(
	$is_complete ? "is-complete" : "not-complete",
);

if ($show_unlocked_message) {
	$custom_classes[] = "show_unlocked";
}

$classes = implode(' ', $custom_classes);

$attributes = get_block_wrapper_attributes([
	'class' => $classes
]);
?>

<div data-amount-to-unlock="5000" data-away-from-template="<?= esc_html($custom_away_message); ?>" <?= $attributes ?>>

		<?= $complete_banner; ?>
		<?= $main_banner; ?>

</div>

<?php

