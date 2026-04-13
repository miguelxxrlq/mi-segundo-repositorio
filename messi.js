// 1. Estado de la aplicación
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];
let currentFilter = 'all';

// 2. Referencias del DOM
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const pendingCount = document.getElementById("pendingCount");
S
// 3. Función para renderizar (dibujar) las tareas
function renderTasks() {
    taskList.innerHTML = ""; // Limpiamos la lista antes de dibujar
    
    // Filtrar tareas según el botón presionado
    const filteredTasks = tasks.filter(t => {
        if (currentFilter === 'active') return !t.completed;
        if (currentFilter === 'completed') return t.completed;
        return true;
    });

    filteredTasks.forEach((task, index) => {
        const li = document.createElement("li");
        
        li.innerHTML = `
            <span class="${task.completed ? 'completed' : ''}" onclick="toggleTask(${index})">
                ${task.text}
            </span>
            <div>
                <button onclick="editTask(${index})">📝</button>
                <button onclick="deleteTask(${index})">❌</button>
            </div>
        `;
        taskList.appendChild(li);
    });

    updateCounters();
    saveToLocalStorage();
}

// 4. Acciones (CRUD)
function addTask() {
    const text = taskInput.value.trim();
    if (text === "") return;
    
    tasks.push({ text: text, completed: false });
    taskInput.value = "";
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

function editTask(index) {
    const newText = prompt("Editar tarea:", tasks[index].text);
    if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText;
        renderTasks();
    }
}

// 5. Filtros y Persistencia
function setFilter(filter) {
    currentFilter = filter;
    renderTasks();
}

function updateCounters() {
    const pending = tasks.filter(t => !t.completed).length;
    pendingCount.innerText = pending;
}

function saveToLocalStorage() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// Eventos iniciales
addBtn.addEventListener("click", addTask);
renderTasks(); // Dibujar al cargar la página