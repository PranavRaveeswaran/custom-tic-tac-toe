class AI
{
    constructor()
    {
        this.aiPlayer = "O";
        this.humanPlayer = "X";
    }

    evaluate(board, depth)
    {
        const winner = board.checkWinner();

        if (winner === this.aiPlayer)
        {
            return 10 - depth;
        }

        if (winner === this.humanPlayer)
        {
            return depth - 10;
        }

        if (board.isFull())
        {
            return 0;
        }

        return null;
    }

    minimax(board, depth, isMaximizing)
    {
        const score = this.evaluate(board, depth);

        if (score !== null)
        {
            return score;
        }

        if (isMaximizing)
        {
            let bestScore = -Infinity;

            for (let i = 0; i < 9; i++)
            {
                if (board.isValidMove(i))
                {
                    board.cells[i] = this.aiPlayer;

                    const score = this.minimax(
                        board, depth + 1, false
                    );

                    board.cells[i] = "";

                    bestScore = Math.max(bestScore, score);
                }
            }

            return bestScore;
        }
        else
        {
            let bestScore = Infinity;

            for (let i = 0; i < 9; i++)
            {
                if (board.isValidMove(i))
                {
                    board.cells[i] = this.humanPlayer;

                    const score = this.minimax(
                        board, depth + 1, true
                    );

                    board.cells[i] = "";

                    bestScore = Math.min(bestScore, score);
                }
            }

            return bestScore;
        }
    }

    getBestMove(board)
    {
        if (board.checkWinner() !== null || board.isFull())
        {
            return -1;
        }

        let bestScore = -Infinity;
        let bestMove = -1;

        for (let i = 0; i < 9; i++)
        {
            if (board.isValidMove(i))
            {
                board.cells[i] = this.aiPlayer;

                const score = this.minimax(board, 0, false);

                board.cells[i] = "";

                if (score > bestScore)
                {
                    bestScore = score;
                    bestMove = i;
                }
            }
        }

        return bestMove;
    }
}