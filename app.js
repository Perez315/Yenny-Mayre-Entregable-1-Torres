//Mi simulador es la creacion de una empresa de servicios de enfermeria prestado por horas valor 1 hora =1500, donde el usuario puede
// seleccionar desde 4 a 48 horas nada mas y se dara el total del valor por hora(s)ingresadas, tambien se muestra en consola las ciudades en las cuales se prestan los servicios
//se tiene 4 tipos diferentes de servicios con igual valor por hora donde el usuario tambien puede selecionarlo.
//Agregue 4 botones solamente de los servicios que presta la empresa.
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
while (servicio.toLowerCase() != 'si' && servicio.toLowerCase() != 'no') {  

    servicio = prompt("Por favor ingrese una respuesta valida. Desea informacion ? Responda con 'Si' o 'No'");
    console.log(servicio);
}   

alert("Quiero Cotizar por horas" + servicio);
console.log("Quiero Cotizar por horas"  + servicio);

let confirmacion = prompt("Confirma que desea cotizar " + servicio + " ? Responda con 'Aceptar' o 'Cancelar'");   
let horas = horasPrompt = parseInt(prompt("Ingrese la cantidad de horas que desea contratar el servicio:"));    
let valorHora = 1500    
if (confirmacion == null){
    alert("El usuario no desea cotizar el servicio");   

} else {
    alert("El usuario desea cotizar el servicio");  
}if (confirmacion.toLowerCase() =='aceptar')        {
    console.log("El usuario no desea cotizar el servicio"); 
} else if (confirmacion.toLowerCase() =='el usuario no desea cotizar el servicio')        {
    console.log("El usuario desea cotizar el servicio"); 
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
    console.log("El total del servicio por " + horas + " horas es de: $" + Totalservicio);HTMLAllCollection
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
        console.log("Ha seleccionado Cuidado de Pacientes postrados en cama"); 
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
 

console.log("El usuario ha finalizado la cotizacion de servicios de enfermeria por horas");



// Lista de servicios disponibles
const servicios = [
  { id: 1, nombre: "Cuidado de adultos mayores", precio: 15 },
  { id: 2, nombre: "Cuidado de Pacientes Post-Operatorios", precio: 25 },
  { id: 3, nombre: "Cuidado de Pacientes con Enfermedades Crónicas", precio: 12 }
  { id: 4, nombre: "Cuidado de Pacientes postrados en cama", precio: 15 },
  
];

let carrito = [];
{
  id,
  nombre,
  precio,
  cantidad
}
function agregarServicio(id) {
  const servicio = servicios.find(s => s.id === id);

  const servicioEnCarrito = carrito.find(item => item.id === id);

  if (servicioEnCarrito) {
    servicioEnCarrito.cantidad++;
  } else {
    carrito.push({
      ...servicio,
      cantidad: 1
    });
  }

  mostrarCarrito();
}
function mostrarTotal() {
  const total = carrito.reduce(
    (suma, item) => suma + item.precio * item.cantidad,
    0
  );

  document.getElementById("total").innerText =
    "Total a pagar: $" + total;
}
function eliminarServicio(id) {
  carrito = carrito.filter(item => item.id !== id);
  mostrarCarrito();
}
function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function cargarCarrito() {
  const data = localStorage.getItem("carrito");
  if (data) {
    carrito = JSON.parse(data);
    mostrarCarrito();
  }
}

cargarCarrito();






