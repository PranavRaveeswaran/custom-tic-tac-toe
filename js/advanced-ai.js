class AdvancedAI
{
    constructor()
    {
        this.aiPlayer = "O";

        this.humanPlayer = "X";

        this.maxDepth = 3;

        this.winningLines =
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

        this.positionWeights =
        [
            5, 2, 5,
            2, 10, 2,
            5, 2, 5
        ];
    }

    getLegalMoves(game)
    {
        const moves = [];

        for (let i = 0; i < 9; i++)
        {
            for (let j = 0; j < 9; j++)
            {
                if (game.isValidMove(i, j))
                {
                    moves.push(
                    {
                        boardIndex: i,
                        cellIndex: j
                    });
                }
            }
        }

        return moves;
    }

    cloneGame(game)
    {
        const copy = new AdvancedGame();

        copy.currentPlayer = game.currentPlayer;

        copy.gameOver = game.gameOver;

        copy.winner = game.winner;

        copy.activeBoard = game.activeBoard;

        copy.lastMove =
        {
            boardIndex: game.lastMove.boardIndex,
            cellIndex: game.lastMove.cellIndex
        };

        for (let i = 0; i < 9; i++)
        {
            copy.innerBoards[i].cells =
                [...game.innerBoards[i].cells];
        }

        copy.outerBoard.cells =
            [...game.outerBoard.cells];

        return copy;
    }

    evaluateInnerBoard(board)
    {
        let score = 0;

        for (let i = 0; i < 9; i++)
        {
            if (board.cells[i] === this.aiPlayer)
            {
                score += this.positionWeights[i];
            }
            else if (board.cells[i] === this.humanPlayer)
            {
                score -= this.positionWeights[i];
            }
        }

        for (const line of this.winningLines)
        {
            let aiCount = 0;
            let humanCount = 0;

            for (const index of line)
            {
                if (board.cells[index] === this.aiPlayer)
                {
                    aiCount++;
                }
                else if (board.cells[index] === this.humanPlayer)
                {
                    humanCount++;
                }
            }

            if (aiCount === 2 && humanCount === 0)
            {
                score += 30;
            }
            else if (humanCount === 2 && aiCount === 0)
            {
                score -= 30;
            }
        }

        return score;
    }

    evaluateOuterBoard(game)
    {
        let score = 0;

        const board = game.outerBoard;

        for (let i = 0; i < 9; i++)
        {
            if (board.cells[i] === this.aiPlayer)
            {
                score += 500;
            }
            else if (board.cells[i] === this.humanPlayer)
            {
                score -= 500;
            }
        }

        for (const line of this.winningLines)
        {
            let aiCount = 0;
            let humanCount = 0;

            let aiPossible = true;
            let humanPossible = true;

            for (const index of line)
            {
                if (board.cells[index] === this.aiPlayer)
                {
                    aiCount++;
                }
                else if (board.cells[index] === this.humanPlayer)
                {
                    humanCount++;
                }

                if (!game.canPlayerClaimBoard(
                    index, this.aiPlayer))
                {
                    aiPossible = false;
                }

                if (!game.canPlayerClaimBoard(
                    index, this.humanPlayer))
                {
                    humanPossible = false;
                }
            }

            if (aiPossible)
            {
                if (aiCount === 2)
                {
                    score += 2000;
                }
                else if (aiCount === 1)
                {
                    score += 100;
                }
            }

            if (humanPossible)
            {
                if (humanCount === 2)
                {
                    score -= 2000;
                }
                else if (humanCount === 1)
                {
                    score -= 100;
                }
            }
        }

        return score;
    }

    evaluateDestination(game)
    {
        let score = 0;

        const player = game.currentPlayer;

        for (let i = 0; i < 9; i++)
        {
            if (!game.isBoardOpen(i))
            {
                continue;
            }

            if (game.activeBoard !== -1 &&
                game.activeBoard !== i)
            {
                continue;
            }

            const board = game.innerBoards[i];

            for (const line of this.winningLines)
            {
                let playerCount = 0;
                let emptyCount = 0;

                for (const index of line)
                {
                    if (board.cells[index] === player)
                    {
                        playerCount++;
                    }
                    else if (board.cells[index] === "")
                    {
                        emptyCount++;
                    }
                }

                if (playerCount === 2 && emptyCount === 1)
                {
                    if (player === this.aiPlayer)
                    {
                        score += 80;
                    }
                    else
                    {
                        score -= 80;
                    }
                }
            }
        }

        return score;
    }

    evaluate(game)
    {
        if (game.gameOver)
        {
            if (game.winner === this.aiPlayer)
            {
                return 100000;
            }

            if (game.winner === this.humanPlayer)
            {
                return -100000;
            }

            return 0;
        }

        if (game.isGuaranteedDraw())
        {
            return 0;
        }

        let score = this.evaluateOuterBoard(game);

        for (let i = 0; i < 9; i++)
        {
            if (game.isBoardOpen(i))
            {
                score += this.evaluateInnerBoard(
                    game.innerBoards[i]
                );
            }
        }

        score += this.evaluateDestination(game);

        return score;
    }

    minimax(game, depth, alpha, beta)
    {
        if (game.gameOver)
        {
            if (game.winner === this.aiPlayer)
            {
                return 100000 + depth;
            }

            if (game.winner === this.humanPlayer)
            {
                return -100000 - depth;
            }

            return 0;
        }

        if (game.isGuaranteedDraw())
        {
            return 0;
        }

        if (depth === 0)
        {
            return this.evaluate(game);
        }

        const moves = this.getLegalMoves(game);

        if (moves.length === 0)
        {
            return this.evaluate(game);
        }

        if (game.currentPlayer === this.aiPlayer)
        {
            let bestScore = -Infinity;

            for (const move of moves)
            {
                const copy = this.cloneGame(game);

                copy.makeMove(
                    move.boardIndex,
                    move.cellIndex
                );

                const score = this.minimax(
                    copy,
                    depth - 1,
                    alpha,
                    beta
                );

                bestScore = Math.max(bestScore, score);

                alpha = Math.max(alpha, bestScore);

                if (alpha >= beta)
                {
                    break;
                }
            }

            return bestScore;
        }
        else
        {
            let bestScore = Infinity;

            for (const move of moves)
            {
                const copy = this.cloneGame(game);

                copy.makeMove(
                    move.boardIndex,
                    move.cellIndex
                );

                const score = this.minimax(
                    copy,
                    depth - 1,
                    alpha,
                    beta
                );

                bestScore = Math.min(bestScore, score);

                beta = Math.min(beta, bestScore);

                if (alpha >= beta)
                {
                    break;
                }
            }

            return bestScore;
        }
    }

    getBestMove(game)
    {
        if (game.gameOver ||
            game.currentPlayer !== this.aiPlayer)
        {
            return null;
        }

        const moves = this.getLegalMoves(game);

        let bestMove = null;

        let bestScore = -Infinity;

        let alpha = -Infinity;

        const beta = Infinity;

        for (const move of moves)
        {
            const copy = this.cloneGame(game);

            copy.makeMove(
                move.boardIndex,
                move.cellIndex
            );

            const score = this.minimax(
                copy,
                this.maxDepth - 1,
                alpha,
                beta
            );

            if (score > bestScore)
            {
                bestScore = score;

                bestMove = move;
            }

            alpha = Math.max(alpha, bestScore);
        }

        return bestMove;
    }
}