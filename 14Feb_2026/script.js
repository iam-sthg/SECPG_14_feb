// Ejemplo: control de música
const audio = document.getElementById('Music');

function activarMusica() {
    audio.muted = false;
    audio.play();
}

function pausarMusica() {
    audio.pause();
    audio.currentTime = 0;
}



const fechaInicio = new Date(2025, 11, 20, 0, 0, 0);

function actualizarContador() {
    // Fecha y hora actual
    const ahora = new Date();
    
    // Diferencia en milisegundos (ahora - fechaInicio)
    const diferencia = ahora - fechaInicio;
    
    // Si por alguna razón la fecha de inicio es futura
    if (diferencia < 0) {
        document.getElementById('dias').textContent = '0';
        document.getElementById('horas').textContent = '0';
        document.getElementById('minutos').textContent = '0';
        document.getElementById('segundos').textContent = '0';
        return;
    }
    
    // Cálculos de tiempo transcurrido
    const segundosTotales = Math.floor(diferencia / 1000);
    const minutosTotales = Math.floor(segundosTotales / 60);
    const horasTotales = Math.floor(minutosTotales / 60);
    const diasTotales = Math.floor(horasTotales / 24);
    
    // Tiempo restante del día actual (para mostrar horas, minutos, segundos)
    const horasRestantes = horasTotales % 24;
    const minutosRestantes = minutosTotales % 60;
    const segundosRestantes = segundosTotales % 60;
    
    // Actualizar el HTML
    document.getElementById('dias').textContent = diasTotales;
    document.getElementById('horas').textContent = horasRestantes;
    document.getElementById('minutos').textContent = minutosRestantes;
    document.getElementById('segundos').textContent = segundosRestantes;
    
    // Opcional: mostrar también totales
    document.getElementById('dias-totales').textContent = diasTotales;
    document.getElementById('horas-totales').textContent = horasTotales;
    document.getElementById('minutos-totales').textContent = minutosTotales;
}

// Actualizar cada segundo
setInterval(actualizarContador, 1000);

// Llamada inicial
actualizarContador();