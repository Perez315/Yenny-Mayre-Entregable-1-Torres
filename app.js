//Mi simulador es la creacion de una empresa de servicios de enfermeria prestado por horas valor 1 hora =1500, donde el usuario puede
// seleccionar desde 4 a 48 horas nada mas y se dara el total del valor por hora(s)ingresadas, tambien se muestra en consola las ciudades en las cuales se prestan los servicios
//se tiene 4 tipos diferentes de servicios con igual valor por hora donde el usuario tambien puede selecionarlo.

function empresa() {  
    console.log("FELICIDADES ELEGISTE LA MEJOR EMPRESA DE ENFERMERIA");
}
empresa();  

let ciudades = ["Buenos Aires", "Córdoba", "Rosario", "Mendoza", "La Plata"];   
console.log("Las ciudades donde prestamos servicio son: " );   
for(let i = 0; i < ciudades.length; i++) {
    console.log(ciudades[i]);
}   

let seleccion;

let servicio = prompt("Bienvenidos a HomeHappy! Empresa de servicios de enfermeria por horas.\nDesea informacion ?")
console.log(servicio);

alert("Quiero Cotizar por horas" + servicio);
console.log("Quiero Cotizar por horas"  + servicio);

let confirmacion = prompt("Confirma que desea cotizar " + servicio + " ? Responda con 'Aceptar' o 'Cancelar'");   
let horas = horasPrompt = parseInt(prompt("Ingrese la cantidad de horas que desea contratar el servicio:"));    
let valorHora = 1500    

if (true) { 
    console.log("El usuario confirmo que desea cotizar " + servicio);
}
else {                  
    console.log("El usuario no desea cotizar el servicio");         
} 
    
if (isNaN(horas)) {
    console.log("Por favor ingrese un numero valido de horas");
}           
else {  

  if (horas < 4 || horas > 48) {
        console.log(" No prestamos el servicio por esa cantidad de horas");
    }    
else {
    let Totalservicio = valorHora * horas 
    console.log("El total del servicio por " + horas + " horas es de: $" + Totalservicio);
    alert("El total del servicio por " + horas + " horas es de: $" + Totalservicio);

}       
}       

do {    seleccion = prompt("Seleccione el servicio que desea contratar:\n 1. Cuidado de Adultos Mayores \n 2. Cuidado de Pacientes Post-Operatorios \n 3. Cuidado de Pacientes con Enfermedades Crónicas \n 4. Cuidado de Pacientes con Discapacidades \n 5. Salir");    
console.log(seleccion);

switch (seleccion) {
    case '1':
        alert("Ha seleccionado Cuidado de Adultos Mayores");
        console.log("Ha seleccionado Cuidado de Adultos Mayores");  
        break;  
    case '2':   
        alert("Ha seleccionado Cuidado de Pacientes Post-Operatorios");
        console.log("Ha seleccionado Cuidado de Pacientes Post-Operatorios");  
        break;  
    case '3':   
        alert("Ha seleccionado Cuidado de Pacientes con Enfermedades Crónicas");    
        console.log("Ha seleccionado Cuidado de Pacientes con Enfermedades Crónicas");  
        break;  
    case '4':   
        alert("Ha seleccionado Cuidado de Pacientes con Discapacidades");
        console.log("Ha seleccionado Cuidado de Pacientes con Discapacidades"); 
        break;  
    case '5':   
        alert("Gracias por visitar HomeHappy. ¡Hasta luego!");
        console.log("Gracias por visitar HomeHappy"); 
        break;  
    default:  
        alert("Opción no válida. Por favor, seleccione una opción del 1 al 5.");

        console.log("Opción no válida. Por favor, seleccione una opción del 1 al 5.");
        break;  
}


 } while (seleccion != '5');    









