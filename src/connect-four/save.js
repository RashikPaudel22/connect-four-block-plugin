import { useBlockProps } from '@wordpress/block-editor';

export default function Save({ attributes }) {
	const {
		title,
		playerOneName,
		playerTwoName,
		playerOneColor,
		playerTwoColor
	} = attributes;
	const blockProps = useBlockProps.save();

	return (
		<div
			{...blockProps}
			data-title={title}
			data-player-one-name={playerOneName}
			data-player-two-name={playerTwoName}
			data-player-one-color={playerOneColor}
			data-player-two-color={playerTwoColor}
		>
			{/* React app will mount here */}
		</div>
	);
}
