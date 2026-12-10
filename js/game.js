class Game
{
    constructor()
    {
        this.currentPlayer = this.getRandomPlayer();
        this.gameOver = false;
        this.winner = null;
    }

    getRandomPlayer()
    {
        if (Math.random() < 0.5)
        {
            return "X";
        }

        return "O";
    }

    switchPlayer()
    {
        if (this.currentPlayer === "X")
        {
            this.currentPlayer = "O";
        }
        else
        {
            this.currentPlayer = "X";
        }
    }

    endGame(winner)
    {
        this.gameOver = true;
        this.winner = winner;
    }

    reset()
    {
        this.currentPlayer = this.getRandomPlayer();
        this.gameOver = false;
        this.winner = null;
    }
}