const STORAGE_KEY = "examen-tareas";

const tareasForm = document.getElementById("tareas");
const tareasInput = document.getElementById("tareas-input");
const tareasList = document.getElementById("Lista-tareas");
const clearCompletedBtn = document.getElementById("clear-completed");

let tareas = [];

function Cargartareas() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return;

  try {
    tareas = JSON.parse(stored);
  } catch (error) {
    console.warn("No se pudieron cargar las tareas guardadas:", error);
    tareas = [];
  }
}

function Guardartareas() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));
}

function MarcarCompleta(id, completed) {
  const tarea = tareas.find((t) => t.id === id);
  if (!tarea) return;

  tarea.completed = completed;
  Guardartareas();
  MostrarTareas();
}

function CrearTarea(tarea) {
  const li = document.createElement("li");
  li.className = "tareas-item";
  li.dataset.id = tarea.id;

  if (tarea.completed) {
    li.classList.add("completed");
  }

  const content = document.createElement("div");
  content.className = "tareas-content";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "tareas-checkbox";
  checkbox.id = `tareas-${tarea.id}`;
  checkbox.checked = Boolean(tarea.completed);
  checkbox.addEventListener("change", () => {
    MarcarCompleta(tarea.id, checkbox.checked);
  });

  const label = document.createElement("label");
  label.className = "tareas-label";
  label.htmlFor = checkbox.id;
  label.textContent = tarea.text;

  if (tarea.completed) {
    label.classList.add("completed");
  }

  content.append(checkbox, label);

  const removeBtn = document.createElement("button");
  removeBtn.className = "delete-btn";
  removeBtn.type = "button";
  removeBtn.textContent = "Eliminar";
  removeBtn.addEventListener("click", () => {
    Borrartarea(tarea.id);
  });

  li.append(content, removeBtn);
  return li;
}

function MostrarTareas() {
  tareasList.innerHTML = "";

  if (tareas.length === 0) {
    const empty = document.createElement("li");
    empty.className = "tareas-item";
    empty.textContent = "No hay tareas. Agrega una para empezar.";
    tareasList.appendChild(empty);
    return;
  }

  tareas.forEach((tarea) => {
    tareasList.appendChild(CrearTarea(tarea));
  });
}

function AñadirTarea(text) {
  const newTarea = {
    id: String(Date.now()),
    text: text.trim(),
    completed: false,
  };

  tareas.unshift(newTarea);
  Guardartareas();
  MostrarTareas();
}

function Borrartarea(id) {
  tareas = tareas.filter((tarea) => tarea.id !== id);
  Guardartareas();
  MostrarTareas();
}

function QuitarTrsCom() {
  tareas = tareas.filter((tarea) => !tarea.completed);
  Guardartareas();
  MostrarTareas();
}

function Aceptar(event) {
  event.preventDefault();

  const value = tareasInput.value.trim();
  if (!value) return;

  AñadirTarea(value);
  tareasInput.value = "";
  tareasInput.focus();
}

function init() {
  Cargartareas();
  MostrarTareas();
  tareasForm.addEventListener("submit", Aceptar);
  if (clearCompletedBtn) {
    clearCompletedBtn.addEventListener("click", QuitarTrsCom);
  }
}

init();
