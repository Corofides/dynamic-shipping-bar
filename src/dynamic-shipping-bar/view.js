/**
 * Dynamic Shipping Bar JS
 *
 * Subscribes to the WooCommerce Cart to retrieve the subtotal of items in the cart.
 *
 * When the subtotal is changed triggers actions to update the amount remaining to
 * reach the free shipping threshold, updates the progress bar to the correct width,
 * and will trigger the change to the completed state as required.
 *
 **/

import {select, subscribe} from '@wordpress/data'; /* window.wp.data; */

document.addEventListener( 'DOMContentLoaded', () => {

	const cartStoreNamespace = 'wc/store/cart';
	const storeExists = select('core/data') ? true : !!window.wp?.data;

	const testCartDataExists = select(cartStoreNamespace);

	if (!testCartDataExists) {
		return;
	}

	let currentSubtotal = null;

	const unsubscribe = subscribe( () => {
		const cartData = select(cartStoreNamespace).getCartData();

		if (!cartData || !cartData.totals) {
			return;
		}

		const newSubtotal = cartData.totals.total_price;

		if (newSubtotal === currentSubtotal) {
			return;
		}

		updateDynamicShippingBlock(newSubtotal);

		currentSubtotal = newSubtotal;

	});

	function updateDynamicShippingBlock(subtotal) {

		const dynamicShippingBar = document.querySelector('.wp-block-create-block-dynamic-shipping-bar');

		const amountToUnlock = dynamicShippingBar.dataset.amountToUnlock;
		const awayFromTemplate = dynamicShippingBar.dataset.awayFromTemplate;

		const wasComplete = dynamicShippingBar.classList.contains('is-complete');
		const isComplete = parseInt(amountToUnlock) <= subtotal;

		if (!wasComplete && isComplete) {
			dynamicShippingBar.classList.add('is-complete');
			return;
		}

		if (wasComplete && !isComplete) {
			dynamicShippingBar.classList.remove('is-complete');
		}

		const awayFromAmount = amountToUnlock - subtotal;
		const formattedAmount = formatPrice(awayFromAmount);
		const awayFromMessage = awayFromTemplate.replace('%s', formattedAmount);
		let percentage = 0;

		if (amountToUnlock > 0) {
			percentage = Math.min((subtotal / amountToUnlock), 1) * 100;
		}

		const progressElement = dynamicShippingBar.querySelector('.progress-bar__inner');

		if (progressElement) {
			progressElement.style.width = percentage + '%';
		}

		const fetch = window.wp.apiFetch;

		fetch({
			path: `/dynamic-shipping-bar/v1/data?amount=${awayFromAmount}&template=${awayFromTemplate}`
		}).then((data) => {

			if (!data.success) {
				return false;
			}

			const awayFromMessageElement = dynamicShippingBar.querySelector('.away-from-message');

			if (!awayFromMessageElement) {
				return false;
			}

			awayFromMessageElement.innerHTML = data.message;

		}).catch((error) => {});

	}
});

