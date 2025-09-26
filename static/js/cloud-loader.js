document.addEventListener('DOMContentLoaded', function() {
    // Función para mostrar el loader
    function showCloudLoader(event) {
        // Prevenir la navegación inmediata
        event.preventDefault();
        
        const loader = document.getElementById('cloud-loader');
        loader.classList.add('active');
        
        // Obtener el href del enlace
        const targetUrl = this.getAttribute('href');
        
        // Ocultar el loader después de 3 segundos y navegar a la URL
        setTimeout(() => {
            loader.classList.remove('active');
            // Navegar a la URL después de que el loader se oculte
            window.location.href = targetUrl;
        }, 3000);
    }

    // Seleccionar todos los enlaces dentro del header
    const headerLinks = document.querySelectorAll('header nav ul li a');
    
    // Añadir event listener a cada enlace
    headerLinks.forEach(link => {
        // Excluir el enlace de logout si no tiene href (es #)
        if (link.getAttribute('href') !== '#') {
            link.addEventListener('click', showCloudLoader);
        }
    });
});