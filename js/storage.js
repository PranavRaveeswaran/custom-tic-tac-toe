class Storage
{
    static get KEY()
    {
        return "custom-tic-tac-toe-preferences";
    }

    static getDefaults()
    {
        return {
            theme: "dark",
            magnification: "auto",
            gameType: "basic",
            gameMode: "human"
        };
    }

    static load()
    {
        const defaults = this.getDefaults();

        try
        {
            const saved = localStorage.getItem(this.KEY);

            if (saved === null)
            {
                return defaults;
            }

            const preferences = JSON.parse(saved);

            if (preferences === null ||
                typeof preferences !== "object")
            {
                return defaults;
            }

            return {
                theme: ["classic", "dark", "retro", "ocean"]
                    .includes(preferences.theme)
                    ? preferences.theme
                    : defaults.theme,

                magnification: ["auto", "on", "off"]
                    .includes(preferences.magnification)
                    ? preferences.magnification
                    : defaults.magnification,

                gameType: ["basic", "advanced"]
                    .includes(preferences.gameType)
                    ? preferences.gameType
                    : defaults.gameType,

                gameMode: ["human", "computer"]
                    .includes(preferences.gameMode)
                    ? preferences.gameMode
                    : defaults.gameMode
            };
        }
        catch (error)
        {
            console.warn(
                "Unable to load preferences.",
                error
            );

            return defaults;
        }
    }

    static save(preferences)
    {
        try
        {
            localStorage.setItem(
                this.KEY,
                JSON.stringify(preferences)
            );

            return true;
        }
        catch (error)
        {
            console.warn(
                "Unable to save preferences.",
                error
            );

            return false;
        }
    }

    static update(key, value)
    {
        const preferences = this.load();

        preferences[key] = value;

        return this.save(preferences);
    }

    static reset()
    {
        try
        {
            localStorage.removeItem(this.KEY);

            return true;
        }
        catch (error)
        {
            console.warn(
                "Unable to reset preferences.",
                error
            );

            return false;
        }
    }
}