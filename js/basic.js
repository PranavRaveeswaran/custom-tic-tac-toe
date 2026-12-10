class BasicGame extends Game
{
    constructor()
    {
        super();

        this.board = new Board();

        this.lastMove = -1;
    }

    makeMove(index)
    {
        if (this.gameOver)
        {
            return false;
        }

        if (!this.board.makeMove(index, this.currentPlayer))
        {
            return false;
        }

        this.lastMove = index;

        const winner = this.board.checkWinner();

        if (winner !== null)
        {
            this.endGame(winner);
        }
        else if (this.board.isFull())
        {
            this.endGame(null);
        }
        else
        {
            this.switchPlayer();
        }

        return true;
    }

    reset()
    {
        super.reset();

        this.board.reset();

        this.lastMove = -1;
    }
}