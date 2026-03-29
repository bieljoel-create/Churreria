const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('.menu');

if (menuBtn && menu) {
  menuBtn.addEventListener('click', () => {
    menu.classList.toggle('open');
  });
}

function enviarFormulario(event) {
  event.preventDefault();

  const estado = document.getElementById('estado-formulario');
  if (estado) {
    estado.textContent = '¡Gracias! Hemos recibido tu solicitud y te responderemos pronto.';
  }

  event.target.reset();
  return false;
}

window.enviarFormulario = enviarFormulario;
