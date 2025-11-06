// Referencias a los elementos del DOM
const inputTarea = document.getElementById('inputTarea');
const agregarBtn = document.getElementById('agregarBtn');
const listaDeTareas = document.getElementById('listaDeTareas');

// EVENTO PRINCIPAL: Agregar Tarea (onclick)
agregarBtn.addEventListener('click', agregarTarea);

// Permite agregar la tarea al presionar 'Enter'
inputTarea.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        agregarTarea();
    }
});

function agregarTarea() {
    const textoTarea = inputTarea.value.trim();

    // Validar si el campo está vacío
    if (textoTarea === '') {
        alert("¡Alerta! El campo de tarea no puede estar vacío.");
        return; // Detiene la función si está vacío
    }

    // 1. Crear el elemento de la lista (li)
    const listItem = document.createElement('li');
    listItem.className = 'tarea-item'; 
    listItem.textContent = textoTarea;

    // 2. Crear el botón de eliminar (X)
    const botonEliminar = document.createElement('button');
    botonEliminar.className = 'eliminar-btn';
    botonEliminar.textContent = 'X';

    // EVENTO: Eliminar Tarea (onclick y remove)
    botonEliminar.addEventListener('click', function(e) {
        // Detener la propagación para que no marque como completada al eliminar
        e.stopPropagation(); 
        // Acceder al padre (el li) y usar remove()
        listItem.remove(); 
    });

    // EVENTO: Marcar como Completada (onclick y classList.toggle)
    listItem.addEventListener('click', function() {
        // classList.toggle añade la clase si no existe, o la quita si existe
        listItem.classList.toggle('completada');
    });

    // 3. Ensamblar los elementos (appendChild)
    listItem.appendChild(botonEliminar); // Añadir el botón X al li
    listaDeTareas.appendChild(listItem); // Añadir el li al ul

    // 4. Limpiar el input después de agregar
    inputTarea.value = '';
}