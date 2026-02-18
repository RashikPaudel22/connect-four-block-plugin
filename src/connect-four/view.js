import { createRoot } from '@wordpress/element';
import Game from './game/Game';

document.addEventListener('DOMContentLoaded', () => {
    const containers = document.querySelectorAll('.wp-block-create-block-connect-four');

    containers.forEach((container) => {
        const title = container.getAttribute('data-title');
        const playerOneName = container.getAttribute('data-player-one-name') || "Player 1";
        const playerTwoName = container.getAttribute('data-player-two-name') || "Player 2";
        const playerOneColor = container.getAttribute('data-player-one-color') || "#ff0000";
        const playerTwoColor = container.getAttribute('data-player-two-color') || "#ffff00";

        const root = createRoot(container);

        root.render(
            <Game
                title={title}
                playerOneName={playerOneName}
                playerTwoName={playerTwoName}
                playerOneColor={playerOneColor}
                playerTwoColor={playerTwoColor}
            />
        );
    });
});
