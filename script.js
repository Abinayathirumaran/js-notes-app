const input = document.getElementById("addTask");
const btn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const error = document.getElementById("errorMsg");


// Add task

btn.addEventListener("click", () => {
    const taskText = input.value.trim();

    if (taskText === "") {
        error.innerHTML = `<small class="text-danger">Please enter a task</small>`;
        return;
    }

    error.innerHTML = "";

    const listElement = document.createElement("li");
    listElement.className = "list-group-item d-flex justify-content-between mb-2 w-10 px-rounded";
    listElement.title = "Click to mark as completed";
    listElement.innerHTML = `<span class="task-text">${input.value}</span>
    <button class="delete-btn btn btn-sm "> ✖</button>`;

    list.appendChild(listElement);
    input.value = "";

    listElement.addEventListener("click", (e) => {
        if (e.target.classList.contains("delete-btn")) {
            e.target.parentElement.remove();
            return;
        }

        const text = document.querySelector(".task-text");
        if (text) {
            text.classList.toggle("text-muted");
            text.classList.toggle("text-decoration-line-through");
        }
    });



})