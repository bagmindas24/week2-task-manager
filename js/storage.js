const Storage = {
    TASK_KEY: "tasks",
    THEME_KEY: "theme",

    getTasks() {
        return JSON.parse(localStorage.getItem(this.TASK_KEY)) || [];
    },

    saveTasks(tasks) {
        localStorage.setItem(this.TASK_KEY, JSON.stringify(tasks));
    },

    getTheme() {
        return localStorage.getItem(this.THEME_KEY) || "light";
    },
    
    saveTheme(theme) {
        localStorage.setItem(this.THEME_KEY, theme);
    }
};
