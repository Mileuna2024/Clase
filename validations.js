
function validaForm() {
    let nombre = document.fvalida.nombre.value.trim();
    const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{3,}$/;

    if (nombre.length === 0) {
        alert("Debe escribir su nombre completo.");
        document.fvalida.nombre.focus();
        return;
    }

    if (!regexNombre.test(nombre)) {
        alert("El nombre debe tener al menos 3 letras y solo puede contener letras y espacios.");
        document.fvalida.nombre.focus();
        return;
    }

    const email = document.getElementById("email").value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
    alert("Debe escribir un correo electrónico válido.");
    document.fvalida.email.focus();
    return;
    }

    let telefono = document.fvalida.telefono.value.trim();
    const regexTelefono = /^\d{8}$/;
    if (!regexTelefono.test(telefono)) {
        alert("El número de teléfono debe contener exactamente 8 dígitos.");
        document.fvalida.telefono.focus();
        return;
    }

    const ciudad = document.fvalida.ciudad.value.trim();
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(ciudad)) {
        alert("La ciudad debe contener solo letras.");
        document.fvalida.ciudad.focus();
        return;
    }

    const fechaEntrada = new Date(document.fvalida.fecha_entrada.value);
    const fechaSalida = new Date(document.fvalida.fecha_salida.value);
    if (!document.fvalida.fecha_entrada.value || !document.fvalida.fecha_salida.value || fechaSalida <= fechaEntrada) {
        alert("La fecha de salida debe ser posterior a la de entrada.");
        document.fvalida.fecha_salida.focus();
        return;
    }

    const huespedes = parseInt(document.fvalida.huespedes.value);
    if (huespedes < 1) {
        alert("Debe haber al menos un huésped.");
        document.fvalida.huespedes.focus();
        return;
    }

    const edades = document.fvalida.edades.value.trim();
    if (!/^(\d{1,2})(,\d{1,2})*$/.test(edades)) {
        alert("Ingrese edades válidas separadas por comas (Ej: 25,30,5).");
        document.fvalida.edades.focus();
        return;
    }


    if (document.fvalida.tipo_habitacion.value === "") {
        alert("Debe seleccionar un tipo de habitación.");
        document.fvalida.tipo_habitacion.focus();
        return;
    }

    if (document.fvalida.tour.value === "") {
        alert("Debe seleccionar un tour.");
        document.fvalida.tour.focus();
        return;
    }

    if (!document.fvalida.terminos.checked) {
        alert("Debe aceptar los términos y políticas de privacidad.");
        return;
    }
    const preciosPorHabitacion = {
    "Confort Individual": 95,
    "Relax Individual": 85,
    "Confort Doble": 135,
    "Relax Doble": 125,
    "Suite Lujo": 220,
    "Suite Ejecutiva": 199,
};

const preciosPorTour = {
    "Rafting": 50,
    "Termales": 50,
    "Canopy": 50,
    "Ninguno": 0 // In case it is allowed not to choose tour
};



 const tipo_Habitacion = document.fvalida.tipo_habitacion.value;
 const tourSeleccionado = document.fvalida.tour.value;

let precioHabitacion = preciosPorHabitacion[tipo_Habitacion];
let precioTour = preciosPorTour[tourSeleccionado];

if (precioHabitacion !== undefined && precioTour !== undefined) {
    const total = precioHabitacion + precioTour;
    const reserva = {
        nombre,
        email,
        telefono,
        ciudad,
        fechaEntrada: document.fvalida.fecha_entrada.value,
        fechaSalida: document.fvalida.fecha_salida.value,
        huespedes,
        edades,
        tipo_Habitacion,
        tour: document.fvalida.tour.value,
        precioHabitacion,
        precioTour,
        total
    };

    let reservas = JSON.parse(localStorage.getItem('reservas')) || [];
        reservas.push(reserva);
        localStorage.setItem('reservas', JSON.stringify(reservas));

        // Confirmation and redirection message
        if (confirm("¡Reserva enviada exitosamente!\nGracias por elegir Hotel CHEIJO.\n\n¿Desea proceder al pago?")) {
        window.open("Pago.html", "_blank");
    }
} else {
    alert("Error: no se encontró el precio para la habitación seleccionada.");
}
  }



function mostrarDatos() {
  let reservas = JSON.parse(localStorage.getItem('reservas'));

  if (reservas.length === 0) {
        alert("No hay datos almacenados todavía.");
        return;
    }

  let mensaje = "Datos almacenados:\n";
  reservas.forEach((reserva, index) => {
    mensaje += `\nReserva ${index + 1}:\n`;
    mensaje += `Nombre: ${reserva.nombre}\n`;
    mensaje += `Correo: ${reserva.email}\n`;
    mensaje += `Teléfono: ${reserva.telefono}\n`;
    mensaje += `Ciudad: ${reserva.ciudad}\n`;
    mensaje += `Entrada: ${reserva.fechaEntrada}\n`;
    mensaje += `Salida: ${reserva.fechaSalida}\n`;
    mensaje += `Huéspedes: ${reserva.huespedes}\n`;
    mensaje += `Edades: ${reserva.edades}\n`;
    mensaje += `Habitación: ${reserva.tipo_Habitacion}\n`;
    mensaje += `Tour: ${reserva.tour}\n`;
    mensaje += `Precio Habitación: $${reserva.precioHabitacion}\n`;
    mensaje += `Precio Tour: $${reserva.precioTour}\n`;
    mensaje += `Total: $${reserva.total}\n`;

  });

  alert(mensaje);
}


function validarFormularioPago() {

   const numeroTarjeta = document.getElementById("numeroTarjeta");
  if (!/^\d{16}$/.test(numeroTarjeta.value.trim())) {
    alert("El número de tarjeta debe contener 16 dígitos.");
    numeroTarjeta.focus();
    return;
  }

   const vencimiento = document.getElementById("vencimiento");
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(vencimiento.value.trim())) {
    alert("Ingrese una fecha válida en formato MM/AA.");
    vencimiento.focus();
    return;
  }

  const codigoSeguridad = document.getElementById("codigoSeguridad");
  if (!/^\d{3}$/.test(codigoSeguridad.value.trim())) {
    alert("El CVV debe contener 3 dígitos.");
    codigoSeguridad.focus();
    return;
  }

const nombreTitular = document.getElementById("nombreTitular");
const regexNombreTitular = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{3,}$/;

if (!regexNombreTitular.test(nombreTitular.value.trim())) {
  alert("El nombre del titular debe tener al menos 3 letras y solo puede contener letras y espacios.");
  nombreTitular.focus();
  return;
}

  const documento = document.getElementById("documentoTitularNumero");
  if (documento.value.trim().length < 6) {
    alert("El número de documento debe tener al menos 6 caracteres.");
    documento.focus();
    return;
  }

const email = document.getElementById("email").value.trim();
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailRegex.test(email)) {
    alert("Debe escribir un correo electrónico válido.");
    document.fvalida.email.focus();
    return;
}

// Mostrar el spinner y ocultar el botón
  const spinner = document.getElementById("spinnerPago");
  const botonPagar = document.getElementById("totalPagar");

  botonPagar.disabled = true;
  spinner.classList.remove("d-none");

  // Simular proceso de pago con timeout
  setTimeout(() => {
    spinner.classList.add("d-none");
    botonPagar.disabled = false;

    alert("✅ Pago procesado correctamente. ¡Gracias por su preferencia!");

    // Redirigir o limpiar formulario si querés
    window.location.href = "Check-in.html";
  }, 2000); // 2 segundos
}




function mostrarTotalPago() {
    const reservas = JSON.parse(localStorage.getItem('reservas')) || [];

    if (reservas.length === 0) {
        document.getElementById("totalPagar").textContent = "No hay reservas registradas.";
        return;
    }

    const ultimaReserva = reservas[reservas.length - 1];
    const total = ultimaReserva.total;

    const totalPagar = document.getElementById("totalPagar");
    totalPagar.textContent = `Total a pagar: $${total}`;
}



function mostrarDetalle(id, esPagina = false) {
  const carruselId = `carousel-${id}`;
  const contenedorDetalle = document.createElement('div');
  contenedorDetalle.classList.add('detalles-habitacion', 'bg-white', 'bg-opacity-75', 'my-4', 'p-4');

  let contenido = "";
  switch (id) {
    case "confortIndividual":
      contenido = `
        <h1 class="text-center mb-4">Confort Individual</h1>
        <div class="row">
          <div class="col-md-6 principal-container container mt-4 bg-white bg-opacity-75 my-5 pb-2">
            <p>Esta encantadora habitacion está diseñada para brindar una experiencia de confort y tranquilidad. La decoración moderna y elegante complementa la vista hacia el Volcán Arenal y la naturaleza. Ideal para viajeros solitarios o de negocios, esta habitación cuenta con:</p>
            <ul>
              <li>Cama individual extra grande</li>
              <li>WiFi gratuito de alta velocidad</li>
              <li>Caja fuerte</li>
              <li>TV de pantalla plana con cable</li>
              <li>Escritorio de trabajo</li>
              <li>Aire acondicionado</li>
              <li>Servicio a la habitación 24/7</li>
            </ul>
            <a href="Reservas.html" class="btn btn-warning">Reservar Ahora</a>
          </div>
          <div class="col-md-6">
            <div id="${carruselId}" class="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="2000">
              <div class="carousel-inner">
                <div class="carousel-item active">
                  <img src="img/Individual/Confort/individual1.jpg" class="d-block w-100 img-fluid rounded-5" alt="Imagen 1">
                </div>
                <div class="carousel-item">
                  <img src="img/Individual/Confort/individual1-2.jpg" class="d-block w-100 img-fluid rounded-5" alt="Imagen s2">
                </div>
                <div class="carousel-item">
                  <img src="img/Individual/Confort/individual1-3.jpg" class="d-block w-100 img-fluid rounded-5" alt="Imagen 3">
                </div>
              </div>
              <button class="carousel-control-prev" type="button" data-bs-target="#${carruselId}" data-bs-slide="prev">
                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Anterior</span>
              </button>
              <button class="carousel-control-next" type="button" data-bs-target="#${carruselId}" data-bs-slide="next">
                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Siguiente</span>
              </button>
            </div>
          </div>
        </div>
      `;
      break;


  case "relaxIndividual":
      contenido = `
        <h1 class="text-center mb-4">Relax Individual</h1>
        <div class="row">
          <div class="col-md-6 principal-container container mt-4 bg-white bg-opacity-75 my-5 pb-2">
            <p>Esta apacible habitación está pensada para ofrecer el máximo descanso en un entorno natural inigualable. Su ambiente sereno y acogedor, junto con un diseño funcional, la convierten en la opción ideal para quienes buscan desconectarse del bullicio y recargar energías rodeados del paisaje volcánico y la tranquilidad de La Fortuna. Perfecta para viajeros independientes, aventureros o quienes desean escapar del estrés diario, esta habitación incluye:</p>
            <ul>
              <li>Cama individual confortable</li>
              <li>WiFi gratuito de alta velocidad</li>
              <li>Caja Fuerte</li>
              <li>TV de pantalla plana con cable</li>
              <li>Aire acondicionado</li>
              <li>Escritorio funcional para trabajo o lectura</li>
              <li>Iluminación cálida para una atmósfera relajante</li>
              <li>Servicio a la habitación 24/7</li>
            </ul>
            <a href="Reservas.html" class="btn btn-warning">Reservar Ahora</a>
          </div>
          <div class="col-md-6">
            <div id="${carruselId}" class="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="2000">
              <div class="carousel-inner">
                <div class="carousel-item active">
                  <img src="img/Individual/Relax/individual2.jpeg" class="d-block w-100 img-fluid rounded-5" alt="Imagen 1">
                </div>
                <div class="carousel-item">
                  <img src="img/Individual/Relax/individual2-2.jpeg" class="d-block w-100 img-fluid rounded-5" alt="Imagen s2">
                </div>
                <div class="carousel-item">
                  <img src="img/Individual/Relax/individual2-3.jpeg" class="d-block w-100 img-fluid rounded-5" alt="Imagen 3">
                </div>
              </div>
              <button class="carousel-control-prev" type="button" data-bs-target="#${carruselId}" data-bs-slide="prev">
                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Anterior</span>
              </button>
              <button class="carousel-control-next" type="button" data-bs-target="#${carruselId}" data-bs-slide="next">
                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Siguiente</span>
              </button>
            </div>
          </div>
        </div>
      `;
      break;

    case "confortDoble":
      contenido = `
        <h1 class="text-center mb-4">Confort Doble</h1>
        <div class="row">
          <div class="col-md-6 principal-container container mt-4 bg-white bg-opacity-75 my-5 pb-2">
            <p>Esta espaciosa y elegante habitación doble está pensada para ofrecer una estancia placentera y romántica en pareja. Gracias a sus amplios ventanales, podrás disfrutar de una vista impresionante al Volcán Arenal y al majestuoso Lago Arenal. La decoración moderna se combina con detalles cálidos que te harán sentir en armonía con la naturaleza circundante. Ideal para quienes buscan confort sin perder la conexión con el entorno. Incluye:</p>
            <ul>
              <li>Cama matrimonial</li>
              <li>Vista panorámica al Volcán y al Lago Arenal</li>
              <li>WiFi gratuito de alta velocidad</li>
              <li>Caja Fuerte</li>
              <li>TV de pantalla plana con cable</li>
              <li>Aire acondicionado</li>
              <li>TV de pantalla plana con cable</li>
              <li>Balcón con ventanales amplios</li>        
              <li>Servicio a la habitación 24/7</li>
            </ul>
            <a href="Reservas.html" class="btn btn-warning">Reservar Ahora</a>
          </div>
          <div class="col-md-6">
            <div id="${carruselId}" class="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="2000">
              <div class="carousel-inner">
                <div class="carousel-item active">
                  <img src="img/Doble/Confort/doble1.jpg" class="d-block w-100 img-fluid rounded-5" alt="Imagen 1">
                </div>
                <div class="carousel-item">
                  <img src="img/Doble/Confort/doble1-2.jpeg" class="d-block w-100 img-fluid rounded-5" alt="Imagen s2">
                </div>
                <div class="carousel-item">
                  <img src="img/Doble/Confort/doble1-3.jpeg" class="d-block w-100 img-fluid rounded-5" alt="Imagen 3">
                </div>
              </div>
              <button class="carousel-control-prev" type="button" data-bs-target="#${carruselId}" data-bs-slide="prev">
                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Anterior</span>
              </button>
              <button class="carousel-control-next" type="button" data-bs-target="#${carruselId}" data-bs-slide="next">
                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Siguiente</span>
              </button>
            </div>
          </div>
        </div>
      `;
      break;


    case "relaxDoble":
      contenido = `
        <h1 class="text-center mb-4">Relax Doble</h1>
        <div class="row">
          <div class="col-md-6 principal-container container mt-4 bg-white bg-opacity-75 my-5 pb-2">
            <p>Diseñada para el descanso total, la habitación Relax Doble es perfecta para parejas que desean un espacio tranquilo con un toque de naturaleza. Ubicada en una zona con acceso a jardines internos, su balcón privado permite disfrutar del aire fresco y la vegetación tropical. La iluminación suave y el mobiliario confortable crean un ambiente íntimo y relajante. Esta habitación cuenta con:</p>
            <ul>
              <li>Dos camas individuales extra grande o una cama doble</li>
              <li>Caja Fuerte</li>
              <li>WiFi gratuito de alta velocidad</li>
              <li>Balcón privado con vista a los jardines</li>
              <li>Aire acondicionado</li>
              <li>TV de pantalla plana con cable</li>
              <li>Escritorio funcional y espacio de lectura</li>
              <li>Servicio a la habitación 24/7</li>
            </ul>
            <a href="Reservas.html" class="btn btn-warning">Reservar Ahora</a>
          </div>
          <div class="col-md-6">
            <div id="${carruselId}" class="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="2000">
              <div class="carousel-inner">
                <div class="carousel-item active">
                  <img src="img/Doble/Relax/doble2.jpg" class="d-block w-100 img-fluid rounded-5" alt="Imagen 1">
                </div>
                <div class="carousel-item">
                  <img src="img/Doble/Relax/doble2-2.jpeg" class="d-block w-100 img-fluid rounded-5" alt="Imagen s2">
                </div>
                <div class="carousel-item">
                  <img src="img/Doble/Relax/doble2-3.jpeg" class="d-block w-100 img-fluid rounded-5" alt="Imagen 3">
                </div>
              </div>
              <button class="carousel-control-prev" type="button" data-bs-target="#${carruselId}" data-bs-slide="prev">
                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Anterior</span>
              </button>
              <button class="carousel-control-next" type="button" data-bs-target="#${carruselId}" data-bs-slide="next">
                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Siguiente</span>
              </button>
            </div>
          </div>
        </div>
      `;
      break;

    case "suiteLujo":
      contenido = `
        <h1 class="text-center mb-4">Suite de Lujo</h1>
        <div class="row">
          <div class="col-md-6 principal-container container mt-4 bg-white bg-opacity-75 my-5 pb-2">
            <p>Esta espectacular suite está diseñada para quienes buscan una experiencia de alto nivel en medio de un paraíso natural. Ubicada estratégicamente para ofrecer una vista panorámica privilegiada del Volcán Arenal, el Lago Arenal y las exuberantes montañas de la zona, combina el lujo moderno con el encanto tropical de La Fortuna. La suite cuenta con amplios espacios, elegancia en cada rincón y comodidades premium que la convierten en el lugar ideal para celebraciones especiales, una escapada de relajación total y una experiencia de lujo.</p>
            <p>Cuenta con:</p>
            <ul>
              <li>Cama king size de lujo con ropa de cama premium</li>
              <li>WiFi gratuito de alta velocidad</li>
              <li>Caja Fuerte</li>
              <li>TV de pantalla plana con cable</li>
              <li>Escritorio de lujo</li>
              <li>Jacuzzi privado con vista</li>
              <li>Sala de estar independiente y comedor</li>
              <li>Baño de mármol con ducha tipo lluvia y amenidades de spa</li>
              <li>Aire acondicionado y ventilación natural</li>
              <li>Servicio a la habitación 24/7</li>
            </ul>
            <a href="Reservas.html" class="btn btn-warning">Reservar Ahora</a>
          </div>
          <div class="col-md-6">
            <div id="${carruselId}" class="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="2000">
              <div class="carousel-inner">
                <div class="carousel-item active">
                  <img src="img/Suite/Lujo/suite1.jpeg" class="d-block w-100 img-fluid rounded-5" alt="Imagen 1">
                </div>
                <div class="carousel-item">
                  <img src="img/Suite/Lujo/suite1-2.jpg" class="d-block w-100 img-fluid rounded-5" alt="Imagen s2">
                </div>
                <div class="carousel-item">
                  <img src="img/Suite/Lujo/suite1-3.jpg" class="d-block w-100 img-fluid rounded-5" alt="Imagen 3">
                </div>
              </div>
              <button class="carousel-control-prev" type="button" data-bs-target="#${carruselId}" data-bs-slide="prev">
                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Anterior</span>
              </button>
              <button class="carousel-control-next" type="button" data-bs-target="#${carruselId}" data-bs-slide="next">
                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Siguiente</span>
              </button>
            </div>
          </div>
        </div>
      `;
      break;


    case "suiteEjecutiva":
      contenido = `
        <h1 class="text-center mb-4">Suite Ejecutiva</h1>
        <div class="row">
          <div class="col-md-6 principal-container container mt-4 bg-white bg-opacity-75 my-5 pb-2">
            <p>Esta sofisticada suite ha sido diseñada para ofrecer una experiencia de hospedaje de primer nivel, ideal tanto para viajes de negocios como escapadas románticas. Su ambiente moderno y acogedor se combina con amplios espacios pensados para el confort y la productividad, rodeado del paisaje natural de La Fortuna. Disfrute de una decoración elegante, áreas separadas para descansar y trabajar, y comodidades pensadas para cada tipo de huésped. Desde la amplia cama matrimonial hasta la sala de estar independiente, cada detalle de esta suite busca brindar una estadia inolvidable. Cuenta con:</p>
            <ul>
              <li>Cama king-size o doble twin (según preferencia)</li>
              <li>WiFi gratuito de alta velocidad</li>
              <li>Caja Fuerte</li>
              <li>TV de pantalla plana con cable</li>
              <li>Área de sala con sofá y mesa de centro</li>
              <li>Escritorio amplio con silla ergonómica</li>
              <li>Baño privado con ducha tipo lluvia</li>
              <li>Aire acondicionado y ventilación natural</li>
              <li>Servicio a la habitación 24/7</li>
            </ul>
            <a href="Reservas.html" class="btn btn-warning">Reservar Ahora</a>
          </div>
          <div class="col-md-6">
            <div id="${carruselId}" class="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="2000">
              <div class="carousel-inner">
                <div class="carousel-item active">
                  <img src="img/Suite/Ejecutiva/suite2.jpg" class="d-block w-100 img-fluid rounded-5" alt="Imagen 1">
                </div>
                <div class="carousel-item">
                  <img src="img/Suite/Ejecutiva/suite2-2.jpeg" class="d-block w-100 img-fluid rounded-5" alt="Imagen s2">
                </div>
                <div class="carousel-item">
                  <img src="img/Suite/Ejecutiva/suite2-3.jpeg" class="d-block w-100 img-fluid rounded-5" alt="Imagen 3">
                </div>
              </div>
              <button class="carousel-control-prev" type="button" data-bs-target="#${carruselId}" data-bs-slide="prev">
                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Anterior</span>
              </button>
              <button class="carousel-control-next" type="button" data-bs-target="#${carruselId}" data-bs-slide="next">
                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Siguiente</span>
              </button>
            </div>
          </div>
        </div>
      `;
      break;


    
    default:
      contenido = `<p class="text-center">No se encontró información para esta habitación.</p>`;
  }

  contenedorDetalle.innerHTML = contenido;

  if (esPagina) {
    const main = document.getElementById("detalleHabitacion");
    main.innerHTML = ""; 
    main.appendChild(contenedorDetalle);
  } else {
    const boton = document.querySelector(`[onclick="mostrarDetalle('${id}')"]`);
    if (boton) {
      boton.closest(".habitacion").after(contenedorDetalle);
    }
  }
}
