const botones = document.querySelectorAll(".btn.btn-primary.boton");
let turno = "X";

botones.forEach((boton) => {
  boton.addEventListener("click", function () {
    boton.textContent = turno;
    boton.disabled = true;

    //Hace comparación de turnos para cambiar entre X y O
    if (turno === "X") {
      turno = "O";
    } else {
      turno = "X";
    }
    if (ganador()) {
      botones.forEach((boton) => (boton.disabled = true));

      setTimeout(() => {
        alert("El ganador es: " + ganador());
      }, 50);

      //refresh de página después de 1.5 seg
      setTimeout(() => {
        location.reload();
      }, 1500);

      return;
    }

    const tablero = obtenerTablero();
    if (tablero.every(vacio)) {
      setTimeout(() => {
        alert("¡Empate!");
        location.reload();
      }, 50);
    }
  });
});

function obtenerTablero() {
  return Array.from(botones).map((boton) => boton.textContent);
}

function ganador() {
  tablero = obtenerTablero();
  const combinacionesGanadoras = [
    //filas
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    //columnas
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    //diagonales
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let combi of combinacionesGanadoras) {
    const [a, b, c] = combi;
    if (tablero[a] && tablero[a] === tablero[b] && tablero[a] === tablero[c]) {
      return tablero[a];
    }
  }
  return null;
}

function vacio(celda) {
  return celda !== "";
}
