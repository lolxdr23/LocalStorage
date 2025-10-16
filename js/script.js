let lista = document.getElementById("lista");
let input = document.getElementById("tarea");
let boton = document.getElementById("agregar");

// Cuando la página carga, recupera las tareas guardadas
window.onload = function() {
  let guardadas = localStorage.getItem("tareas");
  if (guardadas) {
    let tareas = guardadas.split("|");
    tareas.forEach(t => {
      if (t.trim() !== "") {
        agregarTarea(t);
      }
    });
  }
};

// Agregar tarea al hacer clic
boton.onclick = function() {
  let texto = input.value.trim();
  if (texto !== "") {
    agregarTarea(texto);
    guardar();
    input.value = "";
  }
};

// Función para crear el elemento de tarea
function agregarTarea(texto) {
  let li = document.createElement("li");
  li.textContent = texto;

  // Si se hace clic, marcar como hecha
  li.onclick = function() {
    li.classList.toggle("hecha");
    guardar();
  };

  lista.appendChild(li);
}

// Guarda las tareas en localStorage sin JSON
function guardar() {
  let tareas = [];
  let elementos = lista.getElementsByTagName("li");
  for (let i = 0; i < elementos.length; i++) {
    let texto = elementos[i].textContent;
    if (elementos[i].classList.contains("hecha")) {
      texto = "✔" + texto; // marca las completadas
    }
    tareas.push(texto);
  }
  localStorage.setItem("tareas", tareas.join("|"));
}
