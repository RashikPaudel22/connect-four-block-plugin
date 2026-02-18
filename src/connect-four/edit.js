import {
	useBlockProps,
	InspectorControls
} from "@wordpress/block-editor";
import {
	PanelBody,
	TextControl,
	ColorPalette
} from "@wordpress/components";
import Game from "./game/Game";
import './editor.scss';

export default function Edit({ attributes, setAttributes }) {
	const {
		title,
		playerOneName,
		playerTwoName,
		playerOneColor,
		playerTwoColor
	} = attributes;

	const blockProps = useBlockProps();

	return (
		<>
			<InspectorControls>
				<PanelBody title="Game Settings" initialOpen={true}>
					<TextControl
						label="Game Title"
						value={title}
						onChange={(value) => setAttributes({ title: value })}
					/>
					<TextControl
						label="Player 1 Name"
						value={playerOneName}
						onChange={(value) => setAttributes({ playerOneName: value })}
					/>
					<p>Player 1 Color</p>
					<ColorPalette
						colors={[
							{ name: 'Red', color: '#ff0000' },
							{ name: 'Green', color: '#00ff00' },
							{ name: 'Blue', color: '#0000ff' },
						]}
						value={playerOneColor}
						onChange={(color) => setAttributes({ playerOneColor: color })}
					/>
					<TextControl
						label="Player 2 Name"
						value={playerTwoName}
						onChange={(value) => setAttributes({ playerTwoName: value })}
					/>
					<p>Player 2 Color</p>
					<ColorPalette
						colors={[
							{ name: 'Yellow', color: '#ffff00' },
							{ name: 'Orange', color: '#ffa500' },
							{ name: 'Purple', color: '#800080' },
						]}
						value={playerTwoColor}
						onChange={(color) => setAttributes({ playerTwoColor: color })}
					/>
				</PanelBody>
			</InspectorControls>
			<div {...blockProps}>
				<Game
					title={title}
					playerOneName={playerOneName}
					playerTwoName={playerTwoName}
					playerOneColor={playerOneColor}
					playerTwoColor={playerTwoColor}
				/>
			</div>
		</>
	);
}
