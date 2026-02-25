const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let jugador = 0;
let crupier = 0;

function cartaAleatoria() {
    let carta = Math.floor(Math.random() * 11) + 1;
    return carta;
}

function mostrarEstado() {
 console.log("-------------------");
console.log("Tus puntos: " + jugador);
console.log("Puntos del crupier: " + crupier);
 console.log("-------------------");
}

function ajustarLimite(personaje) {
    switch (personaje) {
 case "jugador":
   if (jugador > 21) {
   jugador = 21;
   console.log("Se ajusta a 21 para no superar el límite.");
 }
  break;
 case "crupier":
 if (crupier > 21) {
 crupier = 21;
 console.log("El crupier se ajusta a 21.");
}
  break;
    }
}

function turnoJugador() {
   switch (true) {
  case (jugador >= 21):
  switch (jugador) {
   case 21:
 console.log("Tienes 21 puntos.");
 break;
default:
 ajustarLimite("jugador");
  break;
   }
   turnoCrupier();
   break;

    default:
    rl.question("¿Deseas pedir carta o plantarte? (pedir/plantarse): ", function(opcion) {
   switch (opcion) {
 case "pedir":
  let carta = cartaAleatoria();
  console.log("Sacaste una carta: " + carta);
  jugador += carta;
  ajustarLimite("jugador");
  mostrarEstado();
  turnoJugador();
  break;

  case "plantarse":
    turnoCrupier();
    break;

  default:
  console.log("Opción no válida.");
   turnoJugador();
   break;
  }
    });
    break;
    }
}

function turnoCrupier() {
  console.log("Turno del crupier...");
    while (crupier < 17) {
   let carta = cartaAleatoria();
   console.log("El crupier saca: " + carta);
   crupier += carta;
  ajustarLimite("crupier");
    }

    mostrarEstado();
    resultadoFinal();
}

function resultadoFinal() {
    switch (true) {
 case (jugador > crupier):
 console.log("¡GANASTE la partida!");
 break;
  case (jugador < crupier):
   console.log("PERDISTE la partida.");
   break;
   case (jugador === crupier):
  console.log("EMPATE.");
  break;
    }
    rl.close();
}

console.log("=== BLACKJACK EN TERMINAL ===");

jugador = cartaAleatoria() + cartaAleatoria();
crupier = cartaAleatoria() + cartaAleatoria();

switch (true) {
    case (jugador > 21):
   jugador = 21;
   break;
}

switch (true) {
    case (crupier > 21):
  crupier = 21;
  break;
}

mostrarEstado();
turnoJugador();