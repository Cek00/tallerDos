//Angie Lorena Sierra Tauta - Ejercicio 1

//Declarar variables
let nombre = "Angie Lorena Sierra";
var edad = 20;
let megustaprogramar = true;
let nomegustaprogramar = false;

//Imprimir en consola
console.log("Hola, mi nombre es "+nombre+", tengo "+edad+" años y me gusta programar: "+megustaprogramar);

//Ejercicio 2
let ciudad = "Bogotá";
ciudad = "Medellín";  // Se puede cambiar
console.log("Ciudad:", ciudad);

const pais = "Colombia";
// pais = "Mexico";  //Esto da error porque const no se puede volver a asignar, ya que es una variable que no cambia
console.log("País:", pais);

var color = "Rojo";
{
    var color = "Azul"; // con var se sobrescribe la variable global, var no tiene tanto alcance como let
    console.log("Color dentro del bloque:", color);
}
console.log("Color fuera del bloque:", color);

//Ejercicio 3
let edad = 20;

if (edad >= 18){
    console.log("Eres mayor de edad");
}else{
    console.log("Eres menor de edad");
}

//Ejercicio 4
let dia = "viernes";

switch (dia) {

    case "lunes":
        console.log("Es lunes, inicio de semana");
        break;
    case "martes":
        console.log("Es un dia entre semana");
        break;
    case "miercoles":
        console.log("Es un dia entre semana");
        break;
    case "jueves":
        console.log("Es un dia entre semana");
        break;
    case "viernes":
        console.log("Es viernes, casi fin de semana");
        break;
    case "sabado":
        console.log("Es sabado, fin de semana");
        break;
    case "domingo":
        console.log("Es domingo, fin de semana");
        break;
    
}
    
//Ejercicio 5
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

//Ejercicio 6
let veces = 5; 
let contador = 0;

while (contador < veces) {
    console.log("Hola");
    contador++;
}

