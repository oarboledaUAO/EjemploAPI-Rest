// Obtiene la referencia al formulario con id 'imcForm'
const form = document.getElementById('imcForm');

// Obtiene la referencia al div donde se mostrará la respuesta
const salida = document.getElementById('laRespuesta');

// Agrega un listener al formulario que se activa cuando se envía (submit)
form.addEventListener('submit', async (e) => {
  e.preventDefault(); // Evita que el formulario recargue la página por defecto

  // Lee los valores de los campos del formulario
  const peso = parseFloat(form.elPeso.value);      // Convierte a número decimal
  const estatura = parseFloat(form.laEstatura.value); // Convierte a número decimal
  const accion = form.laAccion.value;              // Acción solicitada

  // --- Validaciones de datos ---
  if (isNaN(peso) || peso <= 0) {
    salida.value = 'Por favor, ingrese un peso válido mayor a 0.';
    return;
  }
  if (isNaN(estatura) || estatura <= 0) {
    salida.value = 'Por favor, ingrese una estatura válida mayor a 0.';
    return;
  }

  try {
    // Envía una petición POST al endpoint '/calcularIMC'
    const resp = await fetch('/calcularIMC', {
      method: 'POST', // Método HTTP
      headers: { 'Content-Type': 'application/json' }, // Indica que enviamos JSON
      body: JSON.stringify({ peso, estatura, accion }) // Convierte los datos a formato JSON
    });

    // Si la respuesta del servidor no es exitosa (status distinto de 200-299)
    if (!resp.ok) {
      console.log('NO valido')
      const error = await resp.json(); // Convierte la respuesta de error a JSON
      salida.value = `Error: ${error.error}`; // Muestra el mensaje de error
      return; // Sale de la función
    }

    // Convierte la respuesta exitosa del servidor a JSON
    const data = await resp.json();

    if (data.accion =="calcular"){
      // Muestra la respuesta en el textarea 'laRespuesta'
      salida.value = aplicarFormato(data)
    }else{
      // Muestra la respuesta en el textarea 'laRespuesta'
      let cadenaSalida = ""
      data.info.forEach( x => cadenaSalida +=aplicarFormato(x)+'\n') 
      salida.value = cadenaSalida;
    }
  } catch {
    // Si ocurre un error de red o el servidor no responde
    salida.value = 'Error de conexión con el servidor.';
  }
});

// funcion que recibe un objeto {peso, estatura, imc} y retorna cadena
function aplicarFormato(dato){
  return `Peso: ${dato.peso}  Estatura: ${dato.estatura}  IMC: ${dato.imc}`;  
}