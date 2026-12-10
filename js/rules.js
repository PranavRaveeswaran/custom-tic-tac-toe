class Rules
{
    constructor()
    {
        this.container =
            document.getElementById("rules-container");

        this.openButton =
            document.getElementById("rules-button");

        this.closeButton =
            document.getElementById("close-rules");

        this.previousButton =
            document.getElementById("rules-previous");

        this.nextButton =
            document.getElementById("rules-next");

        this.progress =
            document.getElementById("rules-progress");

        this.lessonTitle =
            document.getElementById("rules-lesson-title");

        this.content =
            document.getElementById("rules-content");

        this.demo =
            document.getElementById("rules-demo");

        this.pageNumber =
            document.getElementById("rules-page-number");

        this.currentPage = 0;

        this.lessons = this.createLessons();

        this.initializeEvents();
    }

    createLessons()
    {
        return [
            {
                title: "Basic Tic Tac Toe",

                content: `
                    <p>
                        Two players, X and O, take turns
                        placing their symbols in empty cells.
                    </p>

                    <p>
                        The starting player is chosen randomly.
                        The first player to complete three
                        symbols in a row, column or diagonal wins.
                    </p>

                    <p>
                        If the board becomes full without
                        a winner, the game ends in a draw.
                    </p>
                `
            },

            {
                title: "Advanced Board Structure",

                content: `
                    <p>
                        Advanced Tic Tac Toe consists of
                        one outer board containing nine
                        smaller inner boards.
                    </p>

                    <p>
                        Each inner board contains nine cells,
                        giving a total of 81 playable cells.
                    </p>

                    <p>
                        The starting player is chosen randomly
                        and may select any of the 81 cells.
                    </p>
                `
            },

            {
                title: "The Forced-Board Rule",

                content: `
                    <p>
                        The position of your selected cell
                        determines which inner board your
                        opponent must play in next.
                    </p>

                    <p>
                        For example, selecting the centre
                        cell sends your opponent to Board 5,
                        provided that board is open.
                    </p>

                    <p>
                        Try selecting a cell below.
                    </p>
                `
            },

            {
                title: "Claiming and Locking Boards",

                content: `
                    <p>
                        Complete three matching symbols
                        in a row, column or diagonal
                        inside an inner board to claim it.
                    </p>

                    <p>
                        For example, if Player X wins
                        Inner Board 1, then Position 1
                        of the outer board is claimed by X.
                    </p>

                    <p>
                        The claimed inner board is permanently
                        locked and displays a large X or O
                        on the outer board.
                    </p>

                    <p>
                        Neither player can make further
                        moves inside that board.
                    </p>

                    <p>
                        Each claimed board contributes
                        towards winning the overall game.
                    </p>
                `
            },

            {
                title: "Drawn Boards and Free Choice",

                content: `
                    <p>
                        A full inner board without a winner
                        is locked and marked with a grey
                        equals symbol (=).
                    </p>

                    <p>
                        If your move sends your opponent
                        to a claimed or drawn board,
                        your opponent receives free choice.
                    </p>

                    <p>
                        They may select any empty cell
                        in any remaining open board.
                    </p>
                `
            },

            {
                title: "Overall Victory and Draw",

                content: `
                    <p>
                        Claim three inner boards in a row,
                        column or diagonal to win the
                        entire Advanced game.
                    </p>

                    <p>
                        Drawn boards cannot contribute
                        towards a winning line.
                    </p>

                    <p>
                        If all nine inner boards are closed
                        without an overall winner,
                        the game ends in a draw.
                    </p>
                `
            },

            {
                title: "Understanding the Colours",

                content: `
                    <p>
                        Highlighted outer board borders
                        indicate where you are allowed to play.
                    </p>

                    <p>
                        Dimmed boards are currently inactive.
                    </p>

                    <p>
                        Boards displaying a large X or O
                        have been claimed by that player.
                    </p>

                    <p>
                        Boards displaying an equals symbol (=)
                        have ended in a draw.
                    </p>

                    <p>
                        A highlighted cell border indicates
                        the previous move.
                    </p>

                    <p>
                        Green board borders indicate
                        the overall winning line.
                    </p>

                    <p>
                        The exact colours depend on your
                        selected theme. The examples below
                        reflect your current theme.
                    </p>
                `
            },

            {
                title: "Magnification and Controls",

                content: `
                    <p>
                        <strong>Automatic:</strong>
                        Magnification is enabled on screens
                        600 pixels wide or smaller.
                    </p>

                    <p>
                        <strong>Always On:</strong>
                        Select a board to enlarge it before
                        making a move.
                    </p>

                    <p>
                        <strong>Off:</strong>
                        Select legal cells directly.
                    </p>

                    <p>
                        Clicking or tapping a board label
                        always magnifies that board.
                    </p>

                    <p>
                        A valid move automatically returns
                        you to the outer board.
                    </p>

                    <p>
                        To exit magnification manually,
                        use Back to All Boards, double-tap
                        outside the panel, or press Escape.
                    </p>

                    <p>
                        Escape also closes Rules and Settings,
                        starting with the currently visible panel.
                    </p>
                `
            }
        ];
    }

    open()
    {
        this.currentPage = 0;

        this.container.hidden = false;

        this.render();

        this.closeButton.focus();
    }

    close()
    {
        this.container.hidden = true;

        this.openButton.focus();
    }

    isOpen()
    {
        return !this.container.hidden;
    }

    next()
    {
        if (this.currentPage < this.lessons.length - 1)
        {
            this.currentPage++;

            this.render();
        }
        else
        {
            this.close();
        }
    }

    previous()
    {
        if (this.currentPage > 0)
        {
            this.currentPage--;

            this.render();
        }
    }

    render()
    {
        const lesson = this.lessons[this.currentPage];

        this.lessonTitle.textContent = lesson.title;

        this.content.innerHTML = lesson.content;

        this.progress.textContent =
            "Lesson " + (this.currentPage + 1) +
            " of " + this.lessons.length;

        this.pageNumber.textContent =
            (this.currentPage + 1) +
            " / " + this.lessons.length;

        this.previousButton.disabled =
            this.currentPage === 0;

        if (this.currentPage === this.lessons.length - 1)
        {
            this.nextButton.textContent = "Finish";
        }
        else
        {
            this.nextButton.textContent = "Next";
        }

        this.demo.innerHTML = "";

        this.renderDemo();

        document.getElementById("rules-panel").scrollTop = 0;
    }

    initializeEvents()
    {
        this.openButton.addEventListener("click", () =>
        {
            this.open();
        });

        this.closeButton.addEventListener("click", () =>
        {
            this.close();
        });

        this.nextButton.addEventListener("click", () =>
        {
            this.next();
        });

        this.previousButton.addEventListener("click", () =>
        {
            this.previous();
        });

        this.container.addEventListener("click", (event) =>
        {
            if (event.target === this.container)
            {
                this.close();
            }
        });
    }

    createGrid(values, onSelect = null)
    {
        const grid = document.createElement("div");

        grid.classList.add("demo-grid");

        for (let i = 0; i < 9; i++)
        {
            const cell = document.createElement(
                onSelect === null ? "div" : "button"
            );

            cell.classList.add("demo-cell");

            cell.textContent = values[i];

            if (values[i] === "X")
            {
                cell.classList.add("demo-x");
            }
            else if (values[i] === "O")
            {
                cell.classList.add("demo-o");
            }
            else if (values[i] === "=")
            {
                cell.classList.add("demo-draw");
            }

            if (onSelect !== null)
            {
                cell.type = "button";

                cell.addEventListener("click", () =>
                {
                    onSelect(i);
                });
            }

            grid.appendChild(cell);
        }

        return grid;
    }

    demoBasic()
    {
        const values =
        [
            "X", "X", "X",
            "O", "O", "",
            "",  "",  ""
        ];

        const grid = this.createGrid(values);

        for (const index of [0, 1, 2])
        {
            grid.children[index].classList.add(
                "demo-winning"
            );
        }

        this.demo.appendChild(grid);
    }

    demoStructure()
    {
        const outerBoard = document.createElement("div");

        outerBoard.classList.add("demo-outer-board");

        for (let i = 0; i < 9; i++)
        {
            const innerBoard = document.createElement("div");

            innerBoard.classList.add("demo-mini-board");

            const label = document.createElement("div");

            label.textContent = "Board " + (i + 1);

            label.classList.add("demo-caption");

            const grid = this.createGrid(
                Array(9).fill("")
            );

            innerBoard.appendChild(label);

            innerBoard.appendChild(grid);

            outerBoard.appendChild(innerBoard);
        }

        this.demo.appendChild(outerBoard);
    }

    demoForcedBoard()
    {
        const comparison = document.createElement("div");

        comparison.classList.add("demo-comparison");

        const left = document.createElement("div");

        const right = document.createElement("div");

        const message = document.createElement("p");

        message.classList.add("demo-message");

        left.innerHTML = "<strong>Board 1</strong>";

        right.innerHTML = "<strong>Destination</strong>";

        const numbers =
            Array.from({ length: 9 }, (_, i) => i + 1);

        const destinationGrid = this.createGrid(numbers);

        const sourceGrid = this.createGrid(numbers, (index) =>
        {
            for (let i = 0; i < 9; i++)
            {
                sourceGrid.children[i].textContent = i + 1;

                sourceGrid.children[i].classList.remove(
                    "demo-x",
                    "demo-last-move"
                );

                destinationGrid.children[i].classList.remove(
                    "demo-active"
                );
            }

            sourceGrid.children[index].textContent = "X";

            sourceGrid.children[index].classList.add(
                "demo-x",
                "demo-last-move"
            );

            destinationGrid.children[index].classList.add(
                "demo-active"
            );

            message.textContent =
                "X selected Cell " + (index + 1) +
                ". O must now play in Board " +
                (index + 1) + ".";
        });

        left.appendChild(sourceGrid);

        right.appendChild(destinationGrid);

        comparison.appendChild(left);

        comparison.appendChild(right);

        message.textContent =
            "Select a cell to see the opponent's destination.";

        this.demo.appendChild(comparison);

        this.demo.appendChild(message);
    }

    demoClaimBoard()
    {
        const comparison = document.createElement("div");

        comparison.classList.add("demo-comparison");

        const before = document.createElement("div");

        const after = document.createElement("div");

        before.innerHTML =
            "<strong>Inner Board 1</strong>";

        after.innerHTML =
            "<strong>Outer Board</strong>";

        const values =
        [
            "X", "X", "X",
            "O", "",  "O",
            "",  "",  ""
        ];

        const grid = this.createGrid(values);

        for (const index of [0, 1, 2])
        {
            grid.children[index].classList.add(
                "demo-claim-line"
            );
        }

        const outerBoard = document.createElement("div");

        outerBoard.classList.add("demo-outer-board");

        for (let i = 0; i < 9; i++)
        {
            const innerBoard = document.createElement("div");

            innerBoard.classList.add("demo-mini-board");

            const label = document.createElement("div");

            label.classList.add("demo-caption");

            label.textContent = i + 1;

            innerBoard.appendChild(label);

            const innerGrid = this.createGrid(
                i === 0 ? values : Array(9).fill("")
            );

            innerBoard.appendChild(innerGrid);

            if (i === 0)
            {
                innerBoard.classList.add(
                    "demo-claimed-board"
                );

                const overlay = document.createElement("div");

                overlay.classList.add(
                    "demo-claimed-overlay"
                );

                overlay.textContent = "X";

                innerBoard.appendChild(overlay);
            }

            outerBoard.appendChild(innerBoard);
        }

        const beforeCaption = document.createElement("p");

        beforeCaption.classList.add("demo-caption");

        beforeCaption.textContent =
            "Player X wins Inner Board 1.";

        const afterCaption = document.createElement("p");

        afterCaption.classList.add("demo-caption");

        afterCaption.textContent =
            "Board 1 is now claimed and locked by X.";

        before.appendChild(grid);

        before.appendChild(beforeCaption);

        after.appendChild(outerBoard);

        after.appendChild(afterCaption);

        comparison.appendChild(before);

        comparison.appendChild(after);

        this.demo.appendChild(comparison);
    }

    demoFreeChoice()
    {
        const comparison = document.createElement("div");

        comparison.classList.add("demo-comparison");

        const left = document.createElement("div");

        const right = document.createElement("div");

        const message = document.createElement("p");

        message.classList.add("demo-message");

        left.innerHTML = "<strong>Select a cell</strong>";

        right.innerHTML = "<strong>Outer board</strong>";

        const numbers =
            Array.from({ length: 9 }, (_, i) => i + 1);

        const results =
        [
            "X", "2", "3",
            "4", "=", "6",
            "7", "8", "O"
        ];

        const destinationGrid = this.createGrid(results);

        const sourceGrid = this.createGrid(numbers, (index) =>
        {
            for (let i = 0; i < 9; i++)
            {
                destinationGrid.children[i].classList.remove(
                    "demo-active"
                );

                sourceGrid.children[i].textContent = i + 1;

                sourceGrid.children[i].classList.remove(
                    "demo-x",
                    "demo-last-move"
                );
            }

            sourceGrid.children[index].textContent = "X";

            sourceGrid.children[index].classList.add(
                "demo-x",
                "demo-last-move"
            );

            if ([0, 4, 8].includes(index))
            {
                for (let i = 0; i < 9; i++)
                {
                    if (![0, 4, 8].includes(i))
                    {
                        destinationGrid.children[i].classList.add(
                            "demo-active"
                        );
                    }
                }

                message.textContent =
                    "Board " + (index + 1) +
                    " is closed. Your opponent gets free choice!";
            }
            else
            {
                destinationGrid.children[index].classList.add(
                    "demo-active"
                );

                message.textContent =
                    "Board " + (index + 1) +
                    " is open. Your opponent must play there.";
            }
        });

        left.appendChild(sourceGrid);

        right.appendChild(destinationGrid);

        comparison.appendChild(left);

        comparison.appendChild(right);

        message.textContent =
            "Try selecting Cell 1, 5 or 9.";

        this.demo.appendChild(comparison);

        this.demo.appendChild(message);
    }

    demoOverallVictory()
    {
        const values =
        [
            "X", "O", "",
            "",  "X", "O",
            "=", "",  "X"
        ];

        const grid = this.createGrid(values);

        for (const index of [0, 4, 8])
        {
            grid.children[index].classList.add(
                "demo-winning"
            );
        }

        this.demo.appendChild(grid);
    }

    demoColours()
    {
        const grid = this.createGrid(
            [
                "Active", "Inactive", "X",
                "O", "=", "Last",
                "Win", "", ""
            ]
        );

        grid.children[0].classList.add("demo-active");

        grid.children[1].classList.add("demo-inactive");

        grid.children[2].classList.add("demo-claimed-x");

        grid.children[3].classList.add("demo-claimed-o");

        grid.children[4].classList.add("demo-closed-draw");

        grid.children[5].classList.add("demo-last-move");

        grid.children[6].classList.add("demo-winning");

        grid.style.maxWidth = "300px";

        for (const cell of grid.children)
        {
            cell.style.fontSize = "12px";
        }

        grid.children[7].style.visibility = "hidden";

        grid.children[8].style.visibility = "hidden";

        this.demo.appendChild(grid);
    }

    demoMagnification()
    {
        const comparison = document.createElement("div");

        comparison.classList.add("demo-comparison");

        const left = document.createElement("div");

        const right = document.createElement("div");

        left.innerHTML = "<strong>Outer board</strong>";

        right.innerHTML = "<strong>Magnified board</strong>";

        const numbers =
            Array.from({ length: 9 }, (_, i) => i + 1);

        const message = document.createElement("p");

        message.classList.add("demo-message");

        const magnifiedGrid = this.createGrid(
            Array(9).fill("")
        );

        const boardLabel = document.createElement("p");

        boardLabel.classList.add("demo-caption");

        boardLabel.textContent = "Select a board";

        const outerGrid = this.createGrid(numbers, (index) =>
        {
            for (const cell of outerGrid.children)
            {
                cell.classList.remove("demo-active");
            }

            outerGrid.children[index].classList.add(
                "demo-active"
            );

            boardLabel.textContent =
                "Board " + (index + 1);

            message.textContent =
                "Board " + (index + 1) +
                " is now magnified.";
        });

        left.appendChild(outerGrid);

        right.appendChild(boardLabel);

        right.appendChild(magnifiedGrid);

        comparison.appendChild(left);

        comparison.appendChild(right);

        const resetButton = document.createElement("button");

        resetButton.type = "button";

        resetButton.classList.add("demo-reset");

        resetButton.textContent = "Back to All Boards";

        resetButton.addEventListener("click", () =>
        {
            this.demo.innerHTML = "";

            this.demoMagnification();
        });

        message.textContent =
            "Select a board to simulate magnification.";

        this.demo.appendChild(comparison);

        this.demo.appendChild(message);

        this.demo.appendChild(resetButton);
    }

    renderDemo()
    {
        switch (this.currentPage)
        {
            case 0:
                this.demoBasic();
                break;

            case 1:
                this.demoStructure();
                break;

            case 2:
                this.demoForcedBoard();
                break;

            case 3:
                this.demoClaimBoard();
                break;

            case 4:
                this.demoFreeChoice();
                break;

            case 5:
                this.demoOverallVictory();
                break;

            case 6:
                this.demoColours();
                break;

            case 7:
                this.demoMagnification();
                break;
        }
    }
}