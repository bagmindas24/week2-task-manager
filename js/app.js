let tasks = Storage.getTasks(); 
let currentFilter = "all";

// Add a new task
function addTask(text) {
    const sanitizedText = Utils.sanitizeInput(text);

    if (!Utils.isValidTask(sanitizedText)) return;

    const newTask = {
        id: Utils.generateId(),
        text: sanitizedText,
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    Storage.saveTasks(tasks);
    render();
}

// Delete a task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    Storage.saveTasks(tasks);
    render();
}

// Toggle task completion
function toggleComplete(id) {
    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, completed: !task.completed }
            : task
    );

    Storage.saveTasks(tasks);
    render();
}

// Edit task text on double-click
function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    const newText = prompt("Edit Task:", task.text);
    if (newText && newText.trim()) {
        task.text = newText.trim();
        Storage.saveTasks(tasks);
        render();
    }
}

// Get tasks on current filter
function getFilteredTasks() {
    switch (currentFilter) {
        case "active":
            return tasks.filter(task => !task.completed);
        case "completed":
            return tasks.filter(task => task.completed);
        default:
            return tasks;
    }
}

// Render tasks and stats
function render() {
    const filteredTasks = getFilteredTasks();
    UI.renderTasks(filteredTasks);
    UI.updateStats(tasks);

    // Highlight the current filter button
    UI.highlightActiveFilter(currentFilter);

    // Enable drag-and-drop
    addDragAndDrop();
}



// Event Listeners

// Add Task Form
document.getElementById("taskForm").addEventListener("submit", event => {
    event.preventDefault();
    const input = document.getElementById("taskInput");
    addTask(input.value);
    input.value = "";
});

// Task actions
document.getElementById("taskList").addEventListener("click", event => {
    const taskItem = event.target.closest(".task-item");
    if (!taskItem) return;

    const taskId = Number(taskItem.dataset.id);

    if (event.target.type === "checkbox") {
        toggleComplete(taskId);
    }

    if (event.target.classList.contains("delete-btn")) {
        deleteTask(taskId);
    }
});

// Double-click to edit task 
document.getElementById("taskList").addEventListener("dblclick", event => {
    const taskItem = event.target.closest(".task-item");
    if (!taskItem) return;

    const taskId = Number(taskItem.dataset.id);
    if (event.target.classList.contains("task-text")) {
        editTask(taskId);
    }
});

// Filter Buttons
document.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;
        render();
    });
});

// Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");

        // Save theme
        const theme = document.body.classList.contains("dark-theme")
            ? "dark"
            : "light";
        Storage.saveTheme(theme);
    });
}

// Load saved theme on page load
const savedTheme = Storage.getTheme();
if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
}


// Drag & Drop Functionality
function addDragAndDrop() {
    const taskList = document.getElementById("taskList");
    const items = taskList.querySelectorAll(".task-item");

    items.forEach(item => {
        item.setAttribute("draggable", true);

        // Drag start
        item.addEventListener("dragstart", e => {
            e.dataTransfer.setData("text/plain", item.dataset.id);
            item.classList.add("dragging");
        });

        // Drag end
        item.addEventListener("dragend", () => {
            item.classList.remove("dragging");
        });
    });

    // Drag over to reorder
    taskList.addEventListener("dragover", e => {
        e.preventDefault();
        const draggingItem = taskList.querySelector(".dragging");
        const afterElement = getDragAfterElement(taskList, e.clientY);

        if (!afterElement) {
            taskList.appendChild(draggingItem);
        } else {
            taskList.insertBefore(draggingItem, afterElement);
        }
    });

    // Update tasks array after drop
    taskList.addEventListener("drop", () => {
        const newOrder = Array.from(taskList.children).map(
            li => tasks.find(task => task.id == li.dataset.id)
        );
        tasks = newOrder;
        Storage.saveTasks(tasks);
        render();
    });
}

// Helper: Find element after dragging point
function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll(".task-item:not(.dragging)")];

    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;

        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}


render();
