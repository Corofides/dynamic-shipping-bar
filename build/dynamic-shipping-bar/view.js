/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "@wordpress/data"
/*!******************************!*\
  !*** external ["wp","data"] ***!
  \******************************/
(module) {

module.exports = window["wp"]["data"];

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!******************************************!*\
  !*** ./src/dynamic-shipping-bar/view.js ***!
  \******************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_0__);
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

 /* window.wp.data; */

document.addEventListener('DOMContentLoaded', () => {
  const cartStoreNamespace = 'wc/store/cart';
  const storeExists = (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_0__.select)('core/data') ? true : !!window.wp?.data;
  const testCartDataExists = (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_0__.select)(cartStoreNamespace);
  if (!testCartDataExists) {
    return;
  }
  let currentSubtotal = null;
  const unsubscribe = (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_0__.subscribe)(() => {
    const cartData = (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_0__.select)(cartStoreNamespace).getCartData();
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
      percentage = Math.min(subtotal / amountToUnlock, 1) * 100;
    }
    const progressElement = dynamicShippingBar.querySelector('.progress-bar__inner');
    if (progressElement) {
      progressElement.style.width = percentage + '%';
    }
    const fetch = window.wp.apiFetch;
    fetch({
      path: `/dynamic-shipping-bar/v1/data?amount=${awayFromAmount}&template=${awayFromTemplate}`
    }).then(data => {
      if (!data.success) {
        return false;
      }
      const awayFromMessageElement = dynamicShippingBar.querySelector('.away-from-message');
      if (!awayFromMessageElement) {
        return false;
      }
      awayFromMessageElement.innerHTML = data.message;
    }).catch(error => {});
  }
});
})();

/******/ })()
;
//# sourceMappingURL=view.js.map