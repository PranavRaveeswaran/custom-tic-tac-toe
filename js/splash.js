class Splash
{
    constructor()
    {
        this.container =
            document.getElementById("splash-screen");

        this.skipButton =
            document.getElementById("splash-skip");

        this.duration = 3000;

        this.fadeDuration = 300;

        this.timer = null;

        this.isClosing = false;

        this.onComplete = null;

        this.initializeEvents();
    }


    initializeEvents()
    {
        this.container.addEventListener("click", () =>
        {
            this.hide();
        });

        document.addEventListener("keydown", event =>
        {
            if (this.isVisible() &&
                event.key === "Escape")
            {
                event.preventDefault();

                this.hide();
            }
        });
    }


    show(onComplete)
    {
        if (this.isVisible())
        {
            return;
        }

        this.onComplete = onComplete;

        this.isClosing = false;

        this.container.style.setProperty(
            "--splash-duration",
            `${this.duration}ms`
        );

        this.container.classList.remove("splash-exit");

        this.container.hidden = false;

        this.skipButton.focus();

        this.timer = setTimeout(() =>
        {
            this.hide();

        }, this.duration - this.fadeDuration);
    }


    hide()
    {
        if (!this.isVisible() || this.isClosing)
        {
            return;
        }

        this.isClosing = true;

        clearTimeout(this.timer);

        this.container.classList.add("splash-exit");

        setTimeout(() =>
        {
            this.container.hidden = true;

            this.container.classList.remove(
                "splash-exit"
            );

            this.isClosing = false;

            if (typeof this.onComplete === "function")
            {
                const callback = this.onComplete;

                this.onComplete = null;

                callback();
            }

        }, this.fadeDuration);
    }


    isVisible()
    {
        return !this.container.hidden;
    }
}