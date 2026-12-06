
        document.addEventListener('DOMContentLoaded', function() {
            // Elementos del DOM
            const loginForm = document.getElementById('login-form');
            const loginView = document.getElementById('login-view');
            const appView = document.getElementById('app-view');
            const togglePwdBtn = document.getElementById('btn-toggle-pwd');
            const pwdInput = document.getElementById('password');
            const eyeIcon = document.getElementById('eye-icon');

            // 1. Manejo del Submit en el Formulario de Inicio de Sesión
            if (loginForm) {
                loginForm.addEventListener('submit', function(e) {
                    e.preventDefault(); // Evita recargar la página

                    // Cambio de vista ocultando login y mostrando app principal
                    loginView.classList.add('hidden');
                    appView.classList.remove('hidden');

                    // Mostrar por defecto la vista de "Inicio"
                    switchView('inicio');
                });
            }

            // 2. Mostrar / Ocultar Contraseña
            if (togglePwdBtn && pwdInput && eyeIcon) {
                togglePwdBtn.addEventListener('click', function() {
                    const isPassword = pwdInput.getAttribute('type') === 'password';
                    pwdInput.setAttribute('type', isPassword ? 'text' : 'password');
                    eyeIcon.className = isPassword ? 'ph ph-eye-slash' : 'ph ph-eye';
                });
            }
        });

        // 3. Función global para alternar entre las vistas
        function switchView(viewId) {
            // Ocultar todas las secciones
            const sections = document.querySelectorAll('main > section');
            sections.forEach(section => section.classList.add('hidden'));

            // Quitar estado activo del menú
            const menuItems = document.querySelectorAll('.sidebar-menu li');
            menuItems.forEach(item => item.classList.remove('active'));

            // Mostrar sección deseada
            const targetSection = document.getElementById('view-' + viewId);
            if (targetSection) {
                targetSection.classList.remove('hidden');
            }

            // Activar ítem del menú correspondiente
            const targetNav = document.getElementById('nav-' + viewId);
            if (targetNav) {
                targetNav.classList.add('active');
            }
        }

        // 4. Función global para cerrar sesión
        function logout() {
            // Ocultar app y mostrar login
            document.getElementById('app-view').classList.add('hidden');
            document.getElementById('login-view').classList.remove('hidden');

            // Limpiar inputs
            document.getElementById('login-form').reset();
        }
    