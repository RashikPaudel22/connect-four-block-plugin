<?php
// This file is generated. Do not modify it manually.
return array(
	'connect-four' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/connect-four',
		'version' => '0.1.0',
		'title' => 'Connect Four',
		'category' => 'widgets',
		'icon' => 'smiley',
		'description' => 'Example block scaffolded with Create Block tool.',
		'example' => array(
			
		),
		'render' => 'file:./render.php',
		'attributes' => array(
			'title' => array(
				'type' => 'string',
				'default' => 'Connect Four'
			),
			'playerOneName' => array(
				'type' => 'string',
				'default' => 'Player 1'
			),
			'playerTwoName' => array(
				'type' => 'string',
				'default' => 'Player 2'
			),
			'playerOneColor' => array(
				'type' => 'string',
				'default' => '#ff0000'
			),
			'playerTwoColor' => array(
				'type' => 'string',
				'default' => '#ffff00'
			)
		),
		'supports' => array(
			'html' => false
		),
		'textdomain' => 'connect-four',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
