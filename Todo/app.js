const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});

function addTask() {
    const text = taskInput.value.trim();

    if (!text) {
        return;
    }

    const item = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = text;

    const actions = document.createElement("div");
    actions.className = "actions";

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Done";
    doneBtn.className = "done";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";

    actions.append(doneBtn, deleteBtn);
    item.append(span, actions);
    taskList.appendChild(item);

    doneBtn.addEventListener("click", () => {
        item.classList.toggle("done-item");
    });

    deleteBtn.addEventListener("click", () => {
        item.remove();
    });

    taskInput.value = "";
}