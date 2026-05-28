<?php
// This file is generated. Do not modify it manually.
return array(
	'dynamic-shipping-bar' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/dynamic-shipping-bar',
		'version' => '0.1.0',
		'title' => 'Dynamic Shipping Bar',
		'category' => 'widgets',
		'icon' => 'smiley',
		'description' => 'Example block scaffolded with Create Block tool.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false,
			'color' => array(
				'background' => true,
				'text' => true
			),
			'typography' => array(
				'textAlign' => true,
				'fontSize' => true
			),
			'align' => array(
				'wide',
				'full'
			),
			'spacing' => array(
				'margin' => true,
				'padding' => true
			)
		),
		'textdomain' => 'dynamic-shipping-bar',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php',
		'viewScript' => 'file:./view.js',
		'attributes' => array(
			'previewState' => array(
				'type' => 'string',
				'default' => 'progress'
			),
			'shippingTarget' => array(
				'type' => 'number',
				'default' => 50
			),
			'barMessage' => array(
				'type' => 'string',
				'default' => 'Free shipping on orders over'
			),
			'showProgressBar' => array(
				'type' => 'boolean',
				'default' => false
			),
			'progressBarBGColour' => array(
				'type' => 'string',
				'default' => '#fafafa'
			),
			'progressBarFillColour' => array(
				'type' => 'string',
				'default' => '#50C878'
			),
			'progressBarPadding' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'progressBarMargin' => array(
				'type' => 'object',
				'default' => array(
					'top' => '0px',
					'right' => '0px',
					'bottom' => '0px',
					'left' => '0px'
				)
			),
			'progressBarHeight' => array(
				'type' => 'number',
				'default' => 20
			),
			'progressBarOuterRadius' => array(
				'type' => 'object',
				'default' => array(
					'topLeft' => 0,
					'topRight' => 0,
					'bottomLeft' => 0,
					'bottomRight' => 0
				)
			),
			'progressBarInnerRadius' => array(
				'type' => 'object',
				'default' => array(
					'topLeft' => 0,
					'topRight' => 0,
					'bottomLeft' => 0,
					'bottomRight' => 0
				)
			),
			'showAmountFrom' => array(
				'type' => 'boolean',
				'default' => false
			),
			'awayMessage' => array(
				'type' => 'string',
				'default' => 'You are {value} away!',
				'help' => 'The placeholder {value} will show how much more the user needs to spend to unlock free shipping.'
			),
			'showUnlockedMessage' => array(
				'type' => 'boolean',
				'default' => false
			),
			'unlockedMessage' => array(
				'type' => 'string',
				'default' => 'Congratulations! You have unlocked free shipping',
				'help' => 'This message will be shown to the user when they have enough in the cart to unlock free shipping'
			),
			'subtotal' => array(
				'type' => 'number',
				'default' => 0
			)
		)
	)
);
