/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */

import { __experimentalGetBorderClassesAndStyles as getBorderStyles, useBlockProps, InspectorControls, BlockControls } from '@wordpress/block-editor';
import { RangeControl, BoxControl, BorderBoxControl, __experimentalToolsPanelItem as ToolsPanelItem, __experimentalToolsPanel as ToolsPanel, ToolbarGroup, ToolbarButton, BaseControl, ColorPicker, PanelBody, TextControl, ToggleControl, __experimentalNumberControl as NumberControl } from '@wordpress/components';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit({attributes, setAttributes}) {

	const {
		shippingTarget,
		barMessage,
		awayMessage,
		unlockedMessage,
		showAmountFrom,
		showUnlockedMessage,
		previewState,
		showProgressBar,
		progressBarBGColour,
		progressBarFillColour,
		progressBarHeight,
		progressBarMargin,
		progressBarPadding,
		progressBarOuterRadius,
		progressBarInnerRadius,
	} = attributes;


	const customClasses = [];

	if (previewState === "complete") {
		customClasses.push("is-complete");
	}

	if (!showUnlockedMessage) {
		customClasses.push("complete-not-shown");
	}

	const blockProps = useBlockProps({
		className: customClasses.join( " " ),
	});

	const shopData = window.dynamicShippingBarGlobalData || {currencySymbol: '£', defaultCurrency: 'GBP', };

	const price = shopData.currencySymbol + "" + shippingTarget;

	const showCompleteBanner = () => {
		return (
			<strong>{ showUnlockedMessage ? unlockedMessage : __("This state is not shown. Enable to activate", 'dynamic-shipping-bar') }</strong>
		)
	}

	console.log("Progress Bar Height", progressBarHeight);

	const progressBarContainerStyles = {
		width: "100%",
		boxSizing: "border-box",
		height: progressBarHeight + "px",
		paddingLeft: progressBarPadding.left,
		paddingRight: progressBarPadding.right,
		marginTop: progressBarMargin.top,
		marginBottom: progressBarMargin.bottom,
	}

	const progressBarStyles = {
		width: "100%",
		height: "100%",
		backgroundColor: progressBarBGColour,
		padding: 0,
		borderTopLeftRadius: progressBarOuterRadius.topLeft,
		borderTopRightRadius: progressBarOuterRadius.topRight,
		borderBottomLeftRadius: progressBarOuterRadius.bottomLeft,
		borderBottomRightRadius: progressBarOuterRadius.bottomRight,
		overflow: "hidden",
	};

	const progressBarInnerStyles = {
		width: "50%",
		height: "100%",
		backgroundColor: progressBarFillColour,
		borderTopLeftRadius: progressBarInnerRadius.topLeft,
		borderTopRightRadius: progressBarInnerRadius.topRight,
		borderBottomLeftRadius: progressBarInnerRadius.bottomLeft,
		borderBottomRightRadius: progressBarInnerRadius.bottomRight,
		overflow: "hidden",
	};

	const showMainBanner = () => {
		return (
			<>
				<strong>{ barMessage.replace('{price}', price) }</strong> { showAmountFrom ? awayMessage.replace('{value}', '$15.60') : null}
				{showProgressBar ?
					<div style={progressBarContainerStyles}>
						<div style={progressBarStyles}>
							<div style={progressBarInnerStyles} />
						</div>
					</div> : null
				}
			</>
		)
	};

	const resetAll = () => {
		console.log("Reset All");
	}

	console.log("Preview State", previewState);

	return (
		<div>
			<BlockControls>
				<ToolbarGroup
					label={__('Preview State', 'dynamic-shipping-bar')}
				>
					<ToolbarButton
						icon={"clock"}
						label={ __('', 'dynamic-shipping-bar') }
						isActive={ previewState === "progress" }
						onClick={() => setAttributes( {previewState: "progress"} )}
					/>
					<ToolbarButton
						icon={"yes"}
						label={ __('Free shipping amount exceeded', 'dynamic-shipping-bar') }
						isActive={ previewState === "complete" }
						onClick={() => setAttributes( {previewState: "complete"} )}
					/>
				</ToolbarGroup>
			</BlockControls>

			<InspectorControls>

				<PanelBody
					title={ __('Shipping Bar Settings', 'dynamic-shipping-bar')}
					initialOpen={ true } >

					{previewState === "progress" ? <>
						<TextControl
							label={ __('Bar Alert Message', 'dynamic-shipping-bar')}
							value={barMessage}
							onChange={(newText) => setAttributes( {barMessage: newText} )}
						/>
						<NumberControl
							label={ __('Free Shipping Price', 'dynamic-shipping-bar') }
							value={shippingTarget}
							onChange={(newTarget) => setAttributes({shippingTarget: parseInt(newTarget)})}
							step={1}
							min={0}
						/>
						<ToggleControl
							label={ __('Show how far the user is from receiving free shipping', 'dynamic-shipping-bar') }
							checked={showAmountFrom}
							onChange={(showAmountFrom) => setAttributes({showAmountFrom})}
						/>
						{showAmountFrom ?
							<TextControl
								label={ __('Cart value away from message', 'dynamic-shipping-bar')}
								value={awayMessage}
								onChange={(newText) => setAttributes( {awayMessage: newText} )}
							/> : null
						}
					</> : null}
					{previewState === "complete" ? <>
						<ToggleControl
							label={ __('Show a message when user has unlocked free shipping', 'dynamic-shipping-bar') }
							checked={showUnlockedMessage}
							onChange={(showUnlockedMessage) => setAttributes({showUnlockedMessage})}
						/>
						{showUnlockedMessage ?
							<TextControl
								label={ __('Unlocked free shipping message', 'dynamic-shipping-bar')}
								value={unlockedMessage}
								onChange={(newText) => setAttributes( {unlockedMessage: newText} )}
							/> : null
						}
					</> : null}
				</PanelBody>
				<PanelBody
					title={ __('Progress Bar Settings', 'dynamic-shipping-bar') }
					initialOpen={false}
				>
					<ToggleControl
						label={ __('Show Progress Bar', 'dynamic-shipping-bar') }
						checked={showProgressBar}
						onChange={(showProgressBar) => setAttributes({showProgressBar})}
					/>
					{showProgressBar ?
						<>
							<BaseControl
								label={ __('Background Colour', 'dynamic-shipping-bar') }
							>
								<ColorPicker
									color={progressBarBGColour}
									onChange={(progressBarBGColour) => setAttributes({progressBarBGColour})}
									allowAlpha={true}
								/>
							</BaseControl>
							<BaseControl
								label={ __('Fill Colour', 'dynamic-shipping-bar') }
							>
								<ColorPicker
									color={progressBarFillColour}
									onChange={(progressBarFillColour) => setAttributes({progressBarFillColour})}
									allowAlpha={true}
								/>
							</BaseControl>

						</>: null
					}
				</PanelBody>
				{ showProgressBar ? <ToolsPanel
					label={"Progress Bar Dimensions"}
					resetAll={resetAll}
				>
					<ToolsPanelItem
						hasValue={() => !!progressBarHeight}
						value={progressBarHeight}
					>
						<RangeControl
							label={ __('Height (px)', 'dynamic-shipping-bar')}
							onChange={ (progressBarHeight) => {setAttributes({progressBarHeight})} }
							value={progressBarHeight}
						/>
					</ToolsPanelItem>
					<ToolsPanelItem
						hasValue={() => !!progressBarOuterRadius}
						label={__('Progress Bar Outer Radius', 'dynamic-shipping-bar')}
					>
						<RangeControl
							label={ __('Outer Border Radius (px)', 'dynamic-shipping-bar') }
							onChange={ (radius) => {
								const newOuterRadius = {
									"topLeft": radius,
									"topRight": radius,
									"bottomLeft": radius,
									"bottomRight": radius,
								};

								setAttributes({progressBarOuterRadius: newOuterRadius});
							}}
							min={ 0 }
							max={ Math.ceil(progressBarHeight / 2) }
							value={ progressBarOuterRadius.topLeft }
						/>
					</ToolsPanelItem>
					<ToolsPanelItem
						hasValue={() => !!progressBarInnerRadius}
						label={__('Progress Bar Inner Radius', 'dynamic-shipping-bar')}
					>
						<RangeControl
							label={ __('Inner Border Radius (px)', 'dynamic-shipping-bar') }
							onChange={ (radius) => {
								const newOuterRadius = {
									"topLeft": radius,
									"topRight": radius,
									"bottomLeft": radius,
									"bottomRight": radius,
								};

								setAttributes({progressBarInnerRadius: newOuterRadius});
							}}
							min={ 0 }
							max={ Math.ceil(progressBarHeight / 2) }
							value={ progressBarInnerRadius.topLeft }
						/>
					</ToolsPanelItem>

					<ToolsPanelItem
						hasValue={() => !!progressBarMargin}
						label={__('Progress Bar Margins', 'dynamic-shipping-bar')}
					>
						<BoxControl
							label={__('Progress Bar Margin', 'dynamic-shipping-bar')}
							onChange={ (progressBarMargin) => {
								setAttributes({progressBarMargin})}
							}
							values={ progressBarMargin }
							allowReset={true}
							sides={["vertical", "top", "bottom"]}
						/>
					</ToolsPanelItem>
					<ToolsPanelItem
						hasValue={() => !!progressBarPadding}
						label={ __('Progress Bar Padding', 'dynamic-shipping-bar')}
					>
						<BoxControl
							label={ __('Progress Bar Padding', 'dynamic-shipping-bar')}
							onChange={ (progressBarPadding) => {setAttributes({progressBarPadding})} }
							values={ progressBarPadding }
							allowReset={true}
							sides={['horizontal', 'left', 'right']}
						/>
					</ToolsPanelItem>
				</ToolsPanel> : null }
			</InspectorControls>

			<div {...blockProps}>
				{previewState === "progress" || !showUnlockedMessage ? showMainBanner() : showCompleteBanner() }
			</div>

		</div>
	);
}
