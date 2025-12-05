// 1. Obtener referencias a los elementos del DOM
const chordDisplay = document.getElementById('chord-display');
const generateButton = document.getElementById('generate-button');
const chordInput = document.getElementById('chord-input');

// Variable golbal para guardar la referencia al temporizador automatico
let timerId = null;
const INTERVALO_SEGUNDOS = 10;
const INTERVALO_MS = INTERVALO_SEGUNDOS * 1000;

// Función para obtener un acorde aleatorio de la lista
function getRandomChord() {
    // 2. Obtener el texto del textarea, limpiarlo y convertirlo en un array
    // .split(',') -> Divide el string por las comas
    // .map(chord => chord.trim()) -> Elimina espacios en blanco alrededor de cada acorde
    // .filter(chord => chord.length > 0) -> Elimina elementos vacíos (por si hay comas al final o dobles comas)
    const availableChords = chordInput.value
        .split(',')
        .map(chord => chord.trim())
        .filter(chord => chord.length > 0);

    // 3. Verificar si hay acordes disponibles
    if (availableChords.length === 0) {
        chordDisplay.innerHTML = '<h2>¡Añade acordes en la lista!</h2>';
        stopTimer();
        return;
    }

    // 4. Generar un índice aleatorio
    // Math.random() genera un número entre 0 (incluido) y 1 (excluido)
    // Se multiplica por el número total de acordes y se redondea hacia abajo (floor)
    const randomIndex = Math.floor(Math.random() * availableChords.length);

    // 5. Obtener el acorde aleatorio
    const randomChord = availableChords[randomIndex];

    // 6. Mostrar el acorde en la pantalla
    chordDisplay.innerHTML = `<h2>${randomChord}</h2>`;
}

// funcion para iniciar el temporizador automatico
function startTimer() { 
    // 1. prevenir que se inicien multiples temporizadores
    if (timerId !== null) {
        return;
    }

    // 2. ejecutar la funcion getRandomChord cada 10 segundos
    timerId = setInterval(getRandomChord, INTERVALO_MS);

    // 3. cambiar el texto y estilo de boton
    generateButton.textContent = 'Detener Secuencia Automatica';
    generateButton.style.backgroundColor = '#dc3545'; // color rojo para 'Detener'

    // 4. generar el primer acorde inmediatamente
    getRandomChord();

    // 5. opcional: desactivar el area de texto mientras esta en mdo automatico
    chordInput.disabled = true;
 }

// funcion para detener el temporizador automatico
function stopTimer() {
    if (timerId !== null) {
        clearInterval(timerId); // detener el temporizador
        timerId = null; // resetear la variable de referncia
    }
 
    // restaurar el texto y estilo del boton
    generateButton.textContent = 'iniciar secuencia automatica';
    generateButton.style.backgroundColor = '#28a745'; // color verde para 'iniciar'

    // reactivar el area de texto
    chordInput.disabled = false;
}

// ---logica del boton---

// el boton shors sltrnsrs entre iniciar y detener el temporizador
function toggleTimer() {
    if (timerId === null){
        startTimer();
    } else {
        stopTimer();
    }
}
 
 // 7. Añadir el "Listener" al botón para que ejecute la función al hacer clic
generateButton.addEventListener('click', toggleTimer);

// inicializar el boton con el texto de "iniciar" al cargar la pagina
generateButton.textContent = 'iniciar secuencia automatica';

