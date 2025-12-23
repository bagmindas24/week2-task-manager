const Utils = {
    generateId() {
        return Date.now();
    },

    sanitizeInput(text) {
        const div = document.createElement("div");
        div.textContent = text;
        return div.innerHTML;
    },

    isValidTask(text) {
        return text.length > 0;
    }
};
