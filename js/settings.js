class Settings
{
    constructor()
    {
        this.container =
            document.getElementById("settings-container");

        this.panel =
            document.getElementById("settings-panel");

        this.openButton =
            document.getElementById("settings-button");

        this.icon =
            document.getElementById("settings-icon");

        this.isAnimating = false;

        this.closeButton =
            document.getElementById("close-settings");

        this.doneButton =
            document.getElementById("settings-done");

        this.themeSelector =
            document.getElementById("theme-selector");

        this.magnificationSelector =
            document.getElementById("magnification-mode");

        this.magnificationDescription =
            document.getElementById(
                "magnification-description"
            );

        const preferences = Storage.load();

        this.theme = preferences.theme;

        this.themeSelector.value = preferences.theme;

        this.magnificationSelector.value =
            preferences.magnification;

        this.applyTheme();

        this.initializeEvents();

        this.updateMagnificationDescription();
    }

    animateOpen()
    {
        if (this.isAnimating || this.isOpen())
        {
            return;
        }

        this.isAnimating = true;

        this.openButton.disabled = true;

        this.icon.classList.add("settings-spinning");
    }

    open()
    {
        this.container.hidden = false;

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

    getTheme()
    {
        return this.theme;
    }

    getMagnificationMode()
    {
        return this.magnificationSelector.value;
    }

    updateMagnificationDescription()
    {
        const mode = this.getMagnificationMode();

        if (mode === "auto")
        {
            this.magnificationDescription.textContent =
                "Automatically magnify boards on smaller screens.";
        }
        else if (mode === "on")
        {
            this.magnificationDescription.textContent =
                "Always enlarge a board before selecting a cell.";
        }
        else
        {
            this.magnificationDescription.textContent =
                "Play directly. Select a board label to magnify it manually.";
        }
    }

    initializeEvents()
    {
        this.openButton.addEventListener("click", () =>
        {
            this.animateOpen();
        });

        this.icon.addEventListener("animationend", (event) =>
        {
            if (event.animationName !== "rotateSettingsGear" ||
                !this.isAnimating)
            {
                return;
            }

            this.icon.classList.remove("settings-spinning");

            this.isAnimating = false;

            this.openButton.disabled = false;

            this.open();
        });

        this.closeButton.addEventListener("click", () =>
        {
            this.close();
        });

        this.doneButton.addEventListener("click", () =>
        {
            this.close();
        });

        this.container.addEventListener("click", (event) =>
        {
            if (event.target === this.container)
            {
                this.close();
            }
        });

        this.themeSelector.addEventListener("change", () =>
        {
            this.theme = this.themeSelector.value;

            this.applyTheme();

            Storage.update("theme", this.theme);
        });

        this.magnificationSelector.addEventListener("change", () =>
        {
            this.updateMagnificationDescription();

            Storage.update(
                "magnification",
                this.getMagnificationMode()
            );
        });
    }

    applyTheme()
    {
        document.documentElement.setAttribute(
            "data-theme",
            this.theme
        );

        const backgroundColor =
            getComputedStyle(document.documentElement)
                .getPropertyValue("--background-color")
                .trim();

        const themeMeta = document.querySelector(
            'meta[name="theme-color"]'
        );

        if (themeMeta !== null)
        {
            themeMeta.setAttribute(
                "content",
                backgroundColor
            );
        }
    }
}