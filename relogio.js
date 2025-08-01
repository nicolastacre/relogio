function updateClock() {
  const now = new Date();
  const horas = String(now.getHours()).padStart(2, '0');
  const minutos = String(now.getMinutes()).padStart(2, '0');
  const segundos = String(now.getSeconds()).padStart(2, '0');
  document.getElementById('clock').textContent = `${horas}:${minutos}:${segundos}`;
}

setInterval(updateClock, 1000);
updateClock(); // Executa ao carregar
