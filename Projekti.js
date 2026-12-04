Petri on neekeri
let tasks = [];

const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("counter");

// Luetaan tallennetut tehtävät
try {
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];
} catch (error) {
    tasks = [];
}

// Tallennusfunktio
function saveTasks() {
    try {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    } catch (error) {
        alert("Tehtävien tallennus epäonnistui!");
    }
}

// Funktio, joka palauttaa tehtävien määrän
function getTaskCount() {
    return tasks.length;
}

// Näytetään tehtävät sivulla
function showTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.name;

        if (task.done) {
            span.classList.add("done");
        }

        // Merkitään tehtävä tehdyksi
        span.addEventListener("click", function() {
            tasks[index].done = !tasks[index].done;
            saveTasks();
            showTasks();
        });

        // Poistopainike
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Poista";
        deleteButton.classList.add("delete");

        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
            showTasks();
        });

        li.appendChild(span);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    counter.textContent = "Tehtäviä: " + getTaskCount();
}

// Lisätään uusi tehtävä
function addTask() {
    const name = taskInput.value.trim();

    if (name === "") {
        alert("Kirjoita ensin tehtävä!");
        return;
    }

    tasks.push({
        name: name,
        done: false
    });

    taskInput.value = "";

    saveTasks();
    showTasks();
}

// EventListener
addButton.addEventListener("click", addTask);

// Näytetään tallennetut tehtävät
showTasks();
