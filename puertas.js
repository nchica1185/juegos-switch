const readline=require("readline");

const rl=readline.createInterface(
  {input:process.stdin,output:process.stdout});

let puntos=0;

let ronda=1;

function numeroAleatorio(){return Math.floor(Math.random()*3)+1;}

function jugar(){

  console.log("\nRonda "+ronda);
 
  console.log("Elige una puerta: 1, 2 o 3");
 
  rl.question("Tu elección: ",function(opcion){
let premio=numeroAleatorio();

switch(opcion){
case"1":
case"2":
case"3":

console.log("Elegiste la puerta "+opcion);

console.log("La puerta ganadora era: "+premio);

switch(true){
case(parseInt(opcion)===premio):

console.log("¡Ganaste la ronda!");
puntos++;

break;
default:

console.log("Perdiste la ronda.");
break;
}
ronda++;
switch(true){
case(ronda<=3):
jugar();
break;
default:

console.log("\nJuego terminado.");

console.log("Puntaje final: "+puntos);
rl.close();

break;
}
break;
default:

console.log("Opción no válida. Intenta de nuevo.");
jugar();
break;
}
});
}

console.log("=== JUEGO DE LAS PUERTAS ===");

console.log("Adivina la puerta correcta en 3 rondas.");
jugar();