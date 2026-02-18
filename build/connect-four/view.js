/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/connect-four/game/Cell.js"
/*!***************************************!*\
  !*** ./src/connect-four/game/Cell.js ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Cell)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);

function Cell({
  value,
  onClick,
  color,
  row,
  col
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
    className: "cell",
    onClick: onClick,
    "data-row": row,
    "data-col": col,
    children: value && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
      className: "piece",
      style: {
        backgroundColor: color
      }
    })
  });
}

/***/ },

/***/ "./src/connect-four/game/Game.js"
/*!***************************************!*\
  !*** ./src/connect-four/game/Game.js ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Game)
/* harmony export */ });
/* harmony import */ var _board__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./board */ "./src/connect-four/game/board.js");
/* harmony import */ var _GameInfo__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./GameInfo */ "./src/connect-four/game/GameInfo.js");
/* harmony import */ var _useConnectFour__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./useConnectFour */ "./src/connect-four/game/useConnectFour.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);




function Game({
  title,
  playerOneName = "Player 1",
  playerTwoName = "Player 2",
  playerOneColor = "#ff0000",
  playerTwoColor = "#ffff00"
}) {
  const {
    board,
    currentPlayer,
    winner,
    dropPiece,
    resetGame,
    fallingPiece
  } = (0,_useConnectFour__WEBPACK_IMPORTED_MODULE_2__["default"])();
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
    className: "connect-four-app",
    children: [title && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("h2", {
      children: title
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_GameInfo__WEBPACK_IMPORTED_MODULE_1__["default"], {
      currentPlayer: currentPlayer,
      winner: winner,
      resetGame: resetGame,
      playerOneName: playerOneName,
      playerTwoName: playerTwoName
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_board__WEBPACK_IMPORTED_MODULE_0__["default"], {
      board: board,
      dropPiece: dropPiece,
      fallingPiece: fallingPiece,
      playerOneColor: playerOneColor,
      playerTwoColor: playerTwoColor
    })]
  });
}

/***/ },

/***/ "./src/connect-four/game/GameInfo.js"
/*!*******************************************!*\
  !*** ./src/connect-four/game/GameInfo.js ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ GameInfo)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);

function GameInfo({
  currentPlayer,
  winner,
  resetGame,
  playerOneName,
  playerTwoName
}) {
  const currentName = currentPlayer === "R" ? playerOneName : playerTwoName;
  const winnerName = winner === "R" ? playerOneName : playerTwoName;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
    className: "game-info",
    children: [winner ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("h3", {
      children: ["Winner: ", winnerName, " \uD83C\uDF89"]
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("h3", {
      children: ["Turn: ", currentName]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
      onClick: resetGame,
      children: "Reset"
    })]
  });
}

/***/ },

/***/ "./src/connect-four/game/board.js"
/*!****************************************!*\
  !*** ./src/connect-four/game/board.js ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Board)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _Cell__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Cell */ "./src/connect-four/game/Cell.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);



function Board({
  board,
  dropPiece,
  fallingPiece,
  playerOneColor,
  playerTwoColor
}) {
  const [animatePiece, setAnimatePiece] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const boardRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (fallingPiece) {
      const {
        row,
        col
      } = fallingPiece;
      const targetCell = boardRef.current?.querySelector(`[data-row="${row}"][data-col="${col}"]`);
      if (targetCell) {
        const boardRect = boardRef.current.getBoundingClientRect();
        const cellRect = targetCell.getBoundingClientRect();

        // Calculate positions relative to board wrapper
        const left = cellRect.left - boardRect.left;
        const top = cellRect.top - boardRect.top;

        // Start position (above the board)
        const startTop = -cellRect.height - 20; // Start slightly above the board

        setAnimatePiece({
          ...fallingPiece,
          startFall: false,
          style: {
            left: `${left}px`,
            top: `${startTop}px`,
            width: `${cellRect.width}px`,
            height: `${cellRect.height}px`
          },
          targetTop: top
        });

        // Trigger animation in next frame
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setAnimatePiece(prev => prev ? {
              ...prev,
              startFall: true
            } : null);
          });
        });
      }
    } else {
      setAnimatePiece(null);
    }
  }, [fallingPiece]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
    className: "board-wrapper",
    ref: boardRef,
    style: {
      position: "relative"
    },
    children: [animatePiece && animatePiece.style && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
      style: {
        position: "absolute",
        borderRadius: "50%",
        backgroundColor: animatePiece.player === "R" ? playerOneColor : playerTwoColor,
        ...animatePiece.style,
        transform: animatePiece.startFall ? `translateY(${animatePiece.targetTop - parseFloat(animatePiece.style.top)}px)` : "translateY(0)",
        transition: animatePiece.startFall ? `transform ${0.5 + animatePiece.row * 0.05}s ease-in` : "none",
        zIndex: 10,
        pointerEvents: "none",
        // Adjust inner piece size to match the CSS one
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      },
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
        style: {
          width: '85%',
          height: '85%',
          borderRadius: '50%',
          backgroundColor: animatePiece.player === "R" ? playerOneColor : playerTwoColor,
          boxShadow: 'inset 0 -4px 6px rgba(0,0,0,0.2)'
        }
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
      className: "board",
      children: board.map((row, rowIndex) => row.map((cell, colIndex) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Cell__WEBPACK_IMPORTED_MODULE_1__["default"], {
        row: rowIndex,
        col: colIndex,
        value: cell,
        onClick: () => dropPiece(colIndex),
        color: cell === "R" ? playerOneColor : cell === "Y" ? playerTwoColor : undefined
      }, `${rowIndex}-${colIndex}`)))
    })]
  });
}

/***/ },

/***/ "./src/connect-four/game/checkWinner.js"
/*!**********************************************!*\
  !*** ./src/connect-four/game/checkWinner.js ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ checkWinner)
/* harmony export */ });
function checkWinner(board, rows, cols, winLength) {
  const directions = [[0, 1], [1, 0], [1, 1], [1, -1]];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const player = board[row][col];
      if (!player) continue;
      for (let [dx, dy] of directions) {
        let count = 1;
        for (let i = 1; i < winLength; i++) {
          const newRow = row + dx * i;
          const newCol = col + dy * i;
          if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols && board[newRow][newCol] === player) {
            count++;
          } else {
            break;
          }
        }
        if (count === winLength) {
          return player;
        }
      }
    }
  }
  return null;
}

/***/ },

/***/ "./src/connect-four/game/useConnectFour.js"
/*!*************************************************!*\
  !*** ./src/connect-four/game/useConnectFour.js ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ useConnectFour)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _checkWinner_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./checkWinner.js */ "./src/connect-four/game/checkWinner.js");


const ROWS = 6;
const COLS = 7;
const createBoard = () => Array(ROWS).fill(null).map(() => Array(COLS).fill(null));
function useConnectFour() {
  // Standard Connect Four dimensions
  const rows = 6;
  const cols = 7;
  const winLength = 4;
  const animationSpeed = 500;
  const createBoard = () => Array(rows).fill(null).map(() => Array(cols).fill(null));
  const [board, setBoard] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(createBoard());
  const [currentPlayer, setCurrentPlayer] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("R");
  const [winner, setWinner] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [fallingPiece, setFallingPiece] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const dropPiece = colIndex => {
    if (winner || fallingPiece) return;
    const newBoard = board.map(row => [...row]);
    let targetRow = null;
    for (let row = rows - 1; row >= 0; row--) {
      if (!newBoard[row][colIndex]) {
        targetRow = row;
        break;
      }
    }
    if (targetRow === null) return;
    setFallingPiece({
      col: colIndex,
      row: targetRow,
      player: currentPlayer
    });
    setTimeout(() => {
      newBoard[targetRow][colIndex] = currentPlayer;
      const gameWinner = (0,_checkWinner_js__WEBPACK_IMPORTED_MODULE_1__["default"])(newBoard, rows, cols, winLength);
      setBoard(newBoard);
      setFallingPiece(null);
      if (gameWinner) {
        setWinner(gameWinner);
      } else {
        setCurrentPlayer(prev => prev === "R" ? "Y" : "R");
      }
    }, animationSpeed + targetRow * 80);
  };
  const resetGame = () => {
    setBoard(createBoard());
    setCurrentPlayer("R");
    setWinner(null);
    setFallingPiece(null);
  };
  return {
    board,
    currentPlayer,
    winner,
    dropPiece,
    resetGame,
    fallingPiece
  };
}

/***/ },

/***/ "react"
/*!************************!*\
  !*** external "React" ***!
  \************************/
(module) {

module.exports = window["React"];

/***/ },

/***/ "react/jsx-runtime"
/*!**********************************!*\
  !*** external "ReactJSXRuntime" ***!
  \**********************************/
(module) {

module.exports = window["ReactJSXRuntime"];

/***/ },

/***/ "@wordpress/element"
/*!*********************************!*\
  !*** external ["wp","element"] ***!
  \*********************************/
(module) {

module.exports = window["wp"]["element"];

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
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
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
/*!**********************************!*\
  !*** ./src/connect-four/view.js ***!
  \**********************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _game_Game__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./game/Game */ "./src/connect-four/game/Game.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);



document.addEventListener('DOMContentLoaded', () => {
  const containers = document.querySelectorAll('.wp-block-create-block-connect-four');
  containers.forEach(container => {
    const title = container.getAttribute('data-title');
    const playerOneName = container.getAttribute('data-player-one-name') || "Player 1";
    const playerTwoName = container.getAttribute('data-player-two-name') || "Player 2";
    const playerOneColor = container.getAttribute('data-player-one-color') || "#ff0000";
    const playerTwoColor = container.getAttribute('data-player-two-color') || "#ffff00";
    const root = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createRoot)(container);
    root.render(/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_game_Game__WEBPACK_IMPORTED_MODULE_1__["default"], {
      title: title,
      playerOneName: playerOneName,
      playerTwoName: playerTwoName,
      playerOneColor: playerOneColor,
      playerTwoColor: playerTwoColor
    }));
  });
});
})();

/******/ })()
;
//# sourceMappingURL=view.js.map