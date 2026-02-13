// Función para crear un corazón flotante en el fondo
function createFloatingHeart() {
    const heartBg = document.querySelector('.heart-background');
    const heart = document.createElement('div');
    heart.classList.add('heart');
    
    // Posición inicial aleatoria en la parte inferior de la pantalla
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.animationDuration = `${Math.random() * 8 + 7}s`; // Duración de 7 a 15 segundos
    heart.style.opacity = `${Math.random() * 0.5 + 0.3}`; // Opacidad de 0.3 a 0.8
    heart.style.fontSize = `${Math.random() * 20 + 10}px`; // Tamaño de 10px a 30px (aunque ya lo definimos en CSS, podemos variar aquí también)
    
    heartBg.appendChild(heart);

    // Eliminar el corazón cuando termina la animación para no sobrecargar el DOM
    heart.addEventListener('animationend', () => {
        heart.remove();
    });
}

// Crear un nuevo corazón cada cierto tiempo
setInterval(createFloatingHeart, 500); // Crea un corazón cada 0.5 segundos

// Función para el botón "No" escurridizo
function moveButton() {
    const btnNo = document.getElementById('btn-no');
    
    // Obtener las dimensiones del contenedor de botones y del botón
    const buttonsContainer = document.querySelector('.buttons');
    const containerRect = buttonsContainer.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();

    let newX, newY;
    let attempts = 0;
    const padding = 10; // Espacio para que no se pegue a los bordes

    // Intentar encontrar una posición que no se salga del contenedor
    do {
        newX = Math.random() * (containerRect.width - btnRect.width - padding * 2) + padding;
        newY = Math.random() * (containerRect.height - btnRect.height - padding * 2) + padding;
        attempts++;
        if (attempts > 50) { // Fallback para evitar bucles infinitos
            newX = 0; 
            newY = 0;
            break;
        }
    } while (
        // Asegurarse de que no se superponga con el botón "Sí"
        newX < (document.getElementById('btn-yes').offsetWidth + 20) && // Si está a la izquierda del sí
        newY < (document.getElementById('btn-yes').offsetHeight + 20)    // Si está por encima del sí (simplificado)
    );

    btnNo.style.left = `${newX}px`;
    btnNo.style.top = `${newY}px`;
}

// Acción al decir que SÍ
function celebrate() {
    document.querySelector('.invitation-card h1').classList.add('hidden');
    document.querySelector('.invitation-card .question').classList.add('hidden');
    document.querySelector('.buttons').classList.add('hidden');
    document.getElementById('success-message').classList.remove('hidden');
    
    // Efecto de sonido (opcional)
    // const audio = new Audio('celebration.mp3'); 
    // audio.play();

    // Puedes agregar una lluvia de corazones más intensa aquí
}

// Iniciar la creación de corazones de fondo al cargar
document.addEventListener('DOMContentLoaded', () => {
    // Asegurarse de que la carpeta 'js' se ha creado y el script está ahí.
});
<script src="js/script.js"></script>