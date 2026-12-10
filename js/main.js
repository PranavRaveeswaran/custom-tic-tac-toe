const preferences = Storage.load();

const settings = new Settings();

const rules = new Rules();

const splash = new Splash();

const game = new BasicGame();

const cells = document.querySelectorAll("#board .cell");

const statusText = document.getElementById("status");

const restartButton = document.getElementById("restart");

const ai = new AI();

const advancedAI = new AdvancedAI();

const modeSelector =
    document.getElementById("game-mode");

modeSelector.value = preferences.gameMode;

let gameMode = modeSelector.value;

let aiThinking = false;

let aiTimeout = null;

const advancedGame = new AdvancedGame();

const basicBoardElement =
    document.getElementById("board");

const advancedBoardElement =
    document.getElementById("advanced-board");

const typeSelector =
    document.getElementById("game-type");

typeSelector.value = preferences.gameType;

let gameType = typeSelector.value;

const advancedCells = [];

const innerBoardElements = [];

const boardOverlays = [];

const zoomContainer =
    document.getElementById("zoom-container");

const zoomBoard =
    document.getElementById("zoom-board");

const zoomStatus =
    document.getElementById("zoom-status");

const zoomOutButton =
    document.getElementById("zoom-out");

let zoomedBoard = -1;

let lastOutsideTap = 0;

const magnificationContainer =
    document.getElementById("magnification-container");

const magnificationSelector =
    document.getElementById("magnification-mode");

let magnificationMode =
    settings.getMagnificationMode();

const smallScreen =
    window.matchMedia("(max-width: 600px)");

function renderBoardResults()
{
    for (let i = 0; i < 9; i++)
    {
        const result =
            advancedGame.outerBoard.cells[i];

        const innerBoard =
            innerBoardElements[i];

        const overlay =
            boardOverlays[i];

        innerBoard.classList.remove(
            "closed-board",
            "claimed-x",
            "claimed-o",
            "drawn-board"
        );

        overlay.textContent = result;

        overlay.hidden = result === "";

        if (result !== "")
        {
            innerBoard.classList.add("closed-board");

            if (result === "X")
            {
                innerBoard.classList.add("claimed-x");
            }
            else if (result === "O")
            {
                innerBoard.classList.add("claimed-o");
            }
            else if (result === "=")
            {
                innerBoard.classList.add("drawn-board");
            }
        }
    }
}

function createAdvancedBoard()
{
    advancedBoardElement.innerHTML = "";

    advancedCells.length = 0;

    innerBoardElements.length = 0;

    boardOverlays.length = 0;

    for (let i = 0; i < 9; i++)
    {
        const innerBoard =
            document.createElement("div");

        innerBoard.classList.add("inner-board");

        const boardLabel = document.createElement("button");

        boardLabel.type = "button";

        boardLabel.title = "Click to magnify this board";

        boardLabel.addEventListener("click", function(event)
        {
            event.stopPropagation();

            openZoom(i);
        });

        boardLabel.classList.add("board-label");

        boardLabel.textContent = "Board " + (i + 1);

        innerBoard.appendChild(boardLabel);

        const innerCells = [];

        for (let j = 0; j < 9; j++)
        {
            const cell =
                document.createElement("button");

            cell.classList.add(
                "cell",
                "advanced-cell"
            );

            cell.addEventListener("click", function(event)
            {
                if (isMagnificationEnabled())
                {
                    return;
                }

                event.stopPropagation();

                if (aiThinking || isComputerTurn())
                {
                    return;
                }

                if (advancedGame.makeMove(i, j))
                {
                    render();

                    computerMove();
                }
            });

            innerBoard.appendChild(cell);

            innerCells.push(cell);
        }

        const overlay =
            document.createElement("div");

        overlay.classList.add("board-overlay");

        overlay.hidden = true;

        innerBoard.appendChild(overlay);

        boardOverlays.push(overlay);

        innerBoard.addEventListener("click", function()
        {
            if (isMagnificationEnabled())
            {
                openZoom(i);
            }
        });

        advancedBoardElement.appendChild(innerBoard);

        advancedCells.push(innerCells);

        innerBoardElements.push(innerBoard);
    }
}

function renderActiveBoards()
{
    for (let i = 0; i < 9; i++)
    {
        const innerBoard = innerBoardElements[i];

        innerBoard.classList.remove(
            "active-board",
            "inactive-board"
        );

        const isActive =
            !advancedGame.gameOver &&
            advancedGame.isBoardOpen(i) &&
            (
                advancedGame.activeBoard === -1 ||
                advancedGame.activeBoard === i
            );

        if (isActive)
        {
            innerBoard.classList.add("active-board");
        }
        else
        {
            innerBoard.classList.add("inactive-board");
        }
    }
}

function renderAdvancedBoard()
{
    for (let i = 0; i < 9; i++)
    {
        for (let j = 0; j < 9; j++)
        {
            const value =
                advancedGame.innerBoards[i].cells[j];

            const cell = advancedCells[i][j];

            cell.textContent = value;

            cell.classList.remove(
                "x",
                "o",
                "last-move",
                "winning"
            );

            if (value === "X")
            {
                cell.classList.add("x");
            }
            else if (value === "O")
            {
                cell.classList.add("o");
            }

            if (advancedGame.lastMove.boardIndex === i &&
                advancedGame.lastMove.cellIndex === j)
            {
                cell.classList.add("last-move");
            }

            cell.disabled =
                !advancedGame.isValidMove(i, j) ||
                aiThinking ||
                isComputerTurn();
        }
    }
}

function renderAdvancedStatus()
{
    statusText.classList.remove("winner", "draw");

    if (advancedGame.gameOver)
    {
        restartButton.textContent = "Play Again";

        if (advancedGame.winner !== null)
        {
            statusText.textContent =
                "Player " + advancedGame.winner + " wins!";

            statusText.classList.add("winner");
        }
        else
        {
            statusText.textContent =
                "Game ended in a draw!";

            statusText.classList.add("draw");
        }

        return;
    }

    restartButton.textContent = "Restart Game";

    let message = "";

    if (gameMode === "computer")
    {
        if (isComputerTurn())
        {
            message = "Computer is thinking...";
        }
        else
        {
            message = "Your Turn: X";
        }
    }
    else
    {
        message =
            "Current Player: " +
            advancedGame.currentPlayer;
    }

    if (advancedGame.activeBoard === -1)
    {
        message += " | Choose any open board";
    }
    else
    {
        message +=
            " | Play in Board " +
            (advancedGame.activeBoard + 1);
    }

    if (advancedGame.isGuaranteedDraw())
    {
        message += " | Game will end in a draw!";

        statusText.classList.add("draw");
    }

    statusText.textContent = message;
}

function renderOuterWinningLine()
{
    const winningLine =
        advancedGame.outerBoard.getWinningLine();

    for (let i = 0; i < 9; i++)
    {
        innerBoardElements[i].classList.remove(
            "winning-board"
        );

        if (advancedGame.gameOver &&
            winningLine !== null &&
            winningLine.includes(i))
        {
            innerBoardElements[i].classList.add(
                "winning-board"
            );
        }
    }
}

function getCurrentGame()
{
    if (gameType === "basic")
    {
        return game;
    }

    return advancedGame;
}

function isComputerTurn()
{
    const currentGame = getCurrentGame();

    return gameMode === "computer" &&
           currentGame.currentPlayer === "O" &&
           !currentGame.gameOver;
}

function computerMove()
{
    if (splash.isVisible() ||
        !isComputerTurn() ||
        aiThinking)
    {
        return;
    }

    aiThinking = true;

    render();

    aiTimeout = setTimeout(function()
    {
        aiTimeout = null;

        if (gameType === "basic")
        {
            const move = ai.getBestMove(game.board);

            if (move !== -1)
            {
                game.makeMove(move);
            }
        }
        else
        {
            const move =
                advancedAI.getBestMove(advancedGame);

            if (move !== null)
            {
                advancedGame.makeMove(
                    move.boardIndex,
                    move.cellIndex
                );
            }
        }

        aiThinking = false;

        render();

    }, 350);
}

function renderBoard()
{
    const winningLine = game.board.getWinningLine();

    for (let i = 0; i < cells.length; i++)
    {
        const value = game.board.cells[i];

        cells[i].textContent = value;

        cells[i].classList.remove(
            "x",
            "o",
            "last-move",
            "winning"
        );

        if (value === "X")
        {
            cells[i].classList.add("x");
        }
        else if (value === "O")
        {
            cells[i].classList.add("o");
        }

        if (i === game.lastMove)
        {
            cells[i].classList.add("last-move");
        }

        if (winningLine !== null &&
            winningLine.includes(i))
        {
            cells[i].classList.add("winning");
        }

        cells[i].disabled =
            value !== "" ||
            game.gameOver ||
            aiThinking ||
            isComputerTurn();
    }
}

function renderStatus()
{
    statusText.classList.remove("winner", "draw");

    if (game.gameOver)
    {
        restartButton.textContent = "Play Again";

        if (game.winner !== null)
        {
            statusText.textContent =
                "Player " + game.winner + " wins!";

            statusText.classList.add("winner");
        }
        else
        {
            statusText.textContent =
                "Game ended in a draw!";

            statusText.classList.add("draw");
        }
    }
    else
    {
        restartButton.textContent = "Restart Game";

        if (game.board.isGuaranteedDraw(game.currentPlayer))
        {
            statusText.textContent =
                "Game will end in a draw!";

            statusText.classList.add("draw");
        }
        else if (gameMode === "computer")
        {
            if (isComputerTurn())
            {
                statusText.textContent =
                    "Computer is thinking...";
            }
            else
            {
                statusText.textContent =
                    "Your Turn: X";
            }
        }
        else
        {
            statusText.textContent =
                "Current Player: " + game.currentPlayer;
        }
    }
}

function isMagnificationEnabled()
{
    if (magnificationMode === "on")
    {
        return true;
    }

    if (magnificationMode === "off")
    {
        return false;
    }

    return smallScreen.matches;
}

function updateMagnificationMode()
{
    advancedBoardElement.classList.toggle(
        "magnification-enabled",
        isMagnificationEnabled()
    );
}

function openZoom(boardIndex)
{
    if (gameType !== "advanced")
    {
        return;
    }

    zoomedBoard = boardIndex;

    zoomContainer.hidden = false;

    lastOutsideTap = 0;

    renderZoom();
}

function closeZoom()
{
    zoomedBoard = -1;

    zoomContainer.hidden = true;

    zoomBoard.innerHTML = "";

    lastOutsideTap = 0;
}

function renderZoom()
{
    if (zoomedBoard === -1)
    {
        return;
    }

    const boardIndex = zoomedBoard;

    zoomBoard.innerHTML = "";

    const magnifiedBoard =
        innerBoardElements[boardIndex].cloneNode(true);

    const magnifiedCells =
        magnifiedBoard.querySelectorAll(".advanced-cell");

    for (let j = 0; j < 9; j++)
    {
        const cell = magnifiedCells[j];

        cell.disabled =
            !advancedGame.isValidMove(boardIndex, j) ||
            aiThinking ||
            isComputerTurn();

        cell.addEventListener("click", function()
        {
            if (aiThinking || isComputerTurn())
            {
                return;
            }

            if (advancedGame.makeMove(boardIndex, j))
            {
                closeZoom();

                render();

                computerMove();
            }
        });
    }

    zoomBoard.appendChild(magnifiedBoard);

    renderZoomStatus();
}

function renderZoomStatus()
{
    if (zoomedBoard === -1)
    {
        return;
    }

    const result =
        advancedGame.outerBoard.cells[zoomedBoard];

    if (result === "X" || result === "O")
    {
        zoomStatus.textContent =
            "Board claimed by Player " + result;
    }
    else if (result === "=")
    {
        zoomStatus.textContent =
            "This board ended in a draw.";
    }
    else if (advancedGame.gameOver)
    {
        zoomStatus.textContent =
            "Game Over";
    }
    else if (aiThinking || isComputerTurn())
    {
        zoomStatus.textContent =
            "Computer is thinking...";
    }
    else if (advancedGame.activeBoard !== -1 &&
             advancedGame.activeBoard !== zoomedBoard)
    {
        zoomStatus.textContent =
            "Inactive Board | Play in Board " +
            (advancedGame.activeBoard + 1);
    }
    else
    {
        zoomStatus.textContent =
            "Player " +
            advancedGame.currentPlayer +
            " | Select a cell";
    }
}

function render()
{
    if (gameType === "basic")
    {
        basicBoardElement.hidden = false;

        advancedBoardElement.hidden = true;

        renderBoard();

        renderStatus();
    }
    else
    {
        basicBoardElement.hidden = true;

        advancedBoardElement.hidden = false;

        updateMagnificationMode();

        renderAdvancedBoard();

        renderActiveBoards();

        renderBoardResults();

        renderOuterWinningLine();

        renderAdvancedStatus();

        if (zoomedBoard !== -1)
        {
            renderZoom();
        }
    }
}

for (let i = 0; i < cells.length; i++)
{
    cells[i].addEventListener("click", function()
    {
        if (aiThinking || isComputerTurn())
        {
            return;
        }

        if (game.makeMove(i))
        {
            render();

            computerMove();
        }
    });
}

function startNewGame()
{
    clearTimeout(aiTimeout);

    aiTimeout = null;

    aiThinking = false;

    closeZoom();

    if (gameType === "basic")
    {
        game.reset();
    }
    else
    {
        advancedGame.reset();
    }

    render();

    computerMove();
}

restartButton.addEventListener("click", function()
{
    startNewGame();
});

modeSelector.addEventListener("change", function()
{
    gameMode = modeSelector.value;

    Storage.update("gameMode", gameMode);

    startNewGame();
});

typeSelector.addEventListener("change", function()
{
    gameType = typeSelector.value;

    gameMode = modeSelector.value;

    Storage.update("gameType", gameType);

    startNewGame();
});

zoomOutButton.addEventListener("click", function()
{
    closeZoom();
});

zoomContainer.addEventListener("click", function(event)
{
    if (event.target !== zoomContainer)
    {
        return;
    }

    const currentTime = Date.now();

    if (lastOutsideTap !== 0 &&
        currentTime - lastOutsideTap < 350)
    {
        closeZoom();
    }
    else
    {
        lastOutsideTap = currentTime;
    }
});

document.addEventListener("keydown", function(event)
{
    if (splash.isVisible())
    {
        return;
    }

    if (event.key !== "Escape")
    {
        return;
    }

    if (rules.isOpen())
    {
        rules.close();

        return;
    }

    if (settings.isOpen())
    {
        settings.close();

        return;
    }

    if (zoomedBoard !== -1)
    {
        closeZoom();
    }
});

magnificationSelector.addEventListener(
    "change",
    function()
    {
        magnificationMode =
            settings.getMagnificationMode();

        closeZoom();

        render();
    }
);

smallScreen.addEventListener("change", function()
{
    if (gameType === "advanced")
    {
        render();
    }
});

createAdvancedBoard();

modeSelector.disabled = false;

render();

splash.show(() =>
{
    computerMove();
});

// SERVICE WORKER REGISTRATION

if ("serviceWorker" in navigator)
{
    window.addEventListener("load", () =>
    {
        navigator.serviceWorker
            .register("./service-worker.js")
            .then(registration =>
            {
                console.log(
                    "Service Worker registered successfully."
                );

                console.log(
                    "Service Worker scope:",
                    registration.scope
                );
            })
            .catch(error =>
            {
                console.error(
                    "Service Worker registration failed:",
                    error
                );
            });
    });
}
else
{
    console.warn(
        "Service Workers are not supported by this browser."
    );
}