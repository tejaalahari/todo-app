const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all") {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if(filter === "active") return !task.completed;
        if(filter === "completed") return task.completed;

        return true;
    });

    filteredTasks.forEach((task,index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.completed ? "completed" : ""}">
                ${task.text}
            </span>

            <div>
                <button class="complete-btn">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button class="edit-btn">Edit</button>

                <button class="delete-btn">Delete</button>
            </div>
        `;

        li.querySelector(".complete-btn").addEventListener("click", () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks(filter);
        });

        li.querySelector(".edit-btn").addEventListener("click", () => {

            const updatedText = prompt("Edit Task", task.text);

            if(updatedText){
                task.text = updatedText;
                saveTasks();
                renderTasks(filter);
            }
        });

        li.querySelector(".delete-btn").addEventListener("click", () => {

            tasks.splice(index,1);

            saveTasks();
            renderTasks(filter);
        });

        taskList.appendChild(li);

    });
}

addBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if(text){

        tasks.push({
            text:text,
            completed:false
        });

        taskInput.value = "";

        saveTasks();

        renderTasks();
    }
});

document.querySelectorAll("[data-filter]").forEach(btn => {

    btn.addEventListener("click", () => {

        renderTasks(btn.dataset.filter);

    });

});

renderTasks();