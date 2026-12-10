class AdvancedGame extends Game
{
    constructor()
    {
        super();

        this.innerBoards = [];

        for (let i = 0; i < 9; i++)
        {
            this.innerBoards.push(new Board());
        }

        this.outerBoard = new Board();

        this.activeBoard = -1;

        this.lastMove =
        {
            boardIndex: -1,
            cellIndex: -1
        };
    }

    isBoardOpen(boardIndex)
    {
        if (!Number.isInteger(boardIndex) ||
            boardIndex < 0 ||
            boardIndex >= 9)
        {
            return false;
        }

        return this.outerBoard.cells[boardIndex] === "";
    }

    isValidMove(boardIndex, cellIndex)
    {
        if (this.gameOver)
        {
            return false;
        }

        if (!this.isBoardOpen(boardIndex))
        {
            return false;
        }

        if (this.activeBoard !== -1 &&
            this.activeBoard !== boardIndex)
        {
            return false;
        }

        return this.innerBoards[boardIndex].isValidMove(cellIndex);
    }

    makeMove(boardIndex, cellIndex)
    {
        if (!this.isValidMove(boardIndex, cellIndex))
        {
            return false;
        }

        this.innerBoards[boardIndex].makeMove(
            cellIndex,
            this.currentPlayer
        );

        this.lastMove =
        {
            boardIndex: boardIndex,
            cellIndex: cellIndex
        };

        this.updateBoardResult(boardIndex);

        this.checkGameResult();

        if (!this.gameOver)
        {
            this.updateActiveBoard(cellIndex);

            this.switchPlayer();
        }

        return true;
    }

    reset()
    {
        super.reset();

        for (const board of this.innerBoards)
        {
            board.reset();
        }

        this.outerBoard.reset();

        this.activeBoard = -1;

        this.lastMove =
        {
            boardIndex: -1,
            cellIndex: -1
        };
    }

    updateActiveBoard(cellIndex)
    {
        if (this.isBoardOpen(cellIndex))
        {
            this.activeBoard = cellIndex;
        }
        else
        {
            this.activeBoard = -1;
        }
    }

    updateBoardResult(boardIndex)
    {
        const board = this.innerBoards[boardIndex];

        const winner = board.checkWinner();

        if (winner !== null)
        {
            this.outerBoard.cells[boardIndex] = winner;
        }
        else if (board.isFull())
        {
            this.outerBoard.cells[boardIndex] = "=";
        }
    }

    checkGameResult()
    {
        const winner = this.outerBoard.checkWinner();

        if (winner !== null)
        {
            this.endGame(winner);

            this.activeBoard = -1;
        }
        else if (this.outerBoard.isFull())
        {
            this.endGame(null);

            this.activeBoard = -1;
        }
    }

    canPlayerClaimBoard(boardIndex, player)
    {
        const result =
            this.outerBoard.cells[boardIndex];

        if (result !== "")
        {
            return result === player;
        }

        return this.innerBoards[boardIndex]
            .canPlayerStillWin(player);
    }

    canPlayerStillWinGame(player)
    {
        const winningLines =
        [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],

            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],

            [0, 4, 8],
            [2, 4, 6]
        ];

        for (const line of winningLines)
        {
            let possible = true;

            for (const boardIndex of line)
            {
                if (!this.canPlayerClaimBoard(
                    boardIndex, player))
                {
                    possible = false;

                    break;
                }
            }

            if (possible)
            {
                return true;
            }
        }

        return false;
    }

    isGuaranteedDraw()
    {
        if (this.outerBoard.checkWinner() !== null)
        {
            return false;
        }

        return !this.canPlayerStillWinGame("X") &&
               !this.canPlayerStillWinGame("O");
    }
}