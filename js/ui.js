const UI = {
    taskList: document.getElementById("taskList"),
    totalEl: document.getElementById("totalTasks"),
    activeEl: document.getElementById("activeTasks"),
    completedEl: document.getElementById("completedTasks"),
    filterButtons: document.querySelectorAll("[data-filter]"),

    // Render the tasks
    renderTasks(tasks) {
        this.taskList.innerHTML = "";

        if (tasks.length === 0) {
            this.taskList.innerHTML = "<li>No tasks available</li>";
            return;
        }

        tasks.forEach(task => {
            const li = document.createElement("li");
            li.className = `task-item ${task.completed ? "completed" : ""}`;
            li.dataset.id = task.id;

            li.innerHTML = `
                <input type="checkbox" ${task.completed ? "checked" : ""} aria-label="Mark task complete">
                <span class="task-text">${task.text}</span>
                <button class="delete-btn" aria-label="Delete task">Delete</button>
            `;

            // Add drag feedback 
            li.addEventListener("dragstart", () => {
                li.classList.add("dragging");
            });

            li.addEventListener("dragend", () => {
                li.classList.remove("dragging");
            });

            this.taskList.appendChild(li);
        });
    },

    // Update task statistics
    updateStats(tasks) {
        const total = tasks.length;
        const completed = tasks.filter(t => t.completed).length;
        const active = total - completed;

        this.totalEl.textContent = total;
        this.activeEl.textContent = active;
        this.completedEl.textContent = completed;
    },

    // Highlight filter button
    highlightActiveFilter(currentFilter) {
        this.filterButtons.forEach(button => {
            if (button.dataset.filter === currentFilter) {
                button.classList.add("active-filter");
            } else {
                button.classList.remove("active-filter");
            }
        });
    }
};
