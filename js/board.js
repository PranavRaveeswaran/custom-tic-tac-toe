class Board
{
    constructor()
    {
        this.cells = Array(9).fill("");
    }

    isValidMove(index)
    {
        return Number.isInteger(index) &&
               index >= 0 &&
               index < 9 &&
               this.cells[index] === "";
    }

    makeMove(index, player)
    {
        if (player !== "X" && player !== "O")
        {
            return false;
        }

        if (!this.isValidMove(index))
        {
            return false;
        }

        this.cells[index] = player;

        return true;
    }

    getWinningLine()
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
            const [a, b, c] = line;

            if ((this.cells[a] === "X" ||
                this.cells[a] === "O") &&
                this.cells[a] === this.cells[b] &&
                this.cells[b] === this.cells[c])
            {
                return line;
            }
        }

        return null;
    }

    checkWinner()
    {
        const line = this.getWinningLine();

        if (line !== null)
        {
            return this.cells[line[0]];
        }

        return null;
    }

    isFull()
    {
        for (const cell of this.cells)
        {
            if (cell === "")
            {
                return false;
            }
        }

        return true;
    }

    reset()
    {
        this.cells.fill("");
    }

    areAllLinesBlocked()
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
            let hasX = false;
            let hasO = false;

            for (const index of line)
            {
                if (this.cells[index] === "X")
                {
                    hasX = true;
                }
                else if (this.cells[index] === "O")
                {
                    hasO = true;
                }
            }

            if (!hasX || !hasO)
            {
                return false;
            }
        }

        return true;
    }

    isGuaranteedDraw(currentPlayer)
    {
        // Check whether someone has already won.
        if (this.checkWinner() !== null)
        {
            return false;
        }

        // Check for a completed draw.
        if (this.isFull())
        {
            return true;
        }

        // Quick detection using blocked winning lines.
        if (this.areAllLinesBlocked())
        {
            return true;
        }

        // Determine the next player.
        const nextPlayer =
            currentPlayer === "X" ? "O" : "X";

        // Explore every possible legal move.
        for (let i = 0; i < 9; i++)
        {
            if (this.isValidMove(i))
            {
                // Simulate the move.
                this.cells[i] = currentPlayer;

                // Recursively evaluate the resulting board.
                const guaranteedDraw =
                    this.isGuaranteedDraw(nextPlayer);

                // Undo the simulated move.
                this.cells[i] = "";

                // Stop if any winning outcome is possible.
                if (!guaranteedDraw)
                {
                    return false;
                }
            }
        }

        // Every possible continuation ends in a draw.
        return true;
    }

    canPlayerStillWin(player)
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

            for (const index of line)
            {
                if (this.cells[index] !== "" &&
                    this.cells[index] !== player)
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

    isStructurallyDrawn()
    {
        return !this.canPlayerStillWin("X") &&
               !this.canPlayerStillWin("O");
    }
}