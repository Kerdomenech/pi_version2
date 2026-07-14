document.addEventListener('DOMContentLoaded', () => {

    // URL base de la API (ajústala si el backend corre en otro host/puerto)
    const API_URL = 'http://localhost:3000';

    // 1. CAPTURA DE COMPONENTES DEL DOM
    const formulario = document.getElementById('login-form');
    const inputEmail = document.getElementById('email');
    const inputPassword = document.getElementById('password');
    const btnSubmit = document.getElementById('btn-submit');

    // Rutas del panel según el rol devuelto por el backend
    const rutasPorRol = {
        administrador: '../view_admin/index.html',
        psicologo: '../view_psychologist/index.html',
        profesor: '../view_teacher/index.html',
    };

    // 2. EVENTO DE INICIO DE SESIÓN
    if (formulario) {
        formulario.addEventListener('submit', async (e) => {
            e.preventDefault();

            const correoIngresado = inputEmail.value.trim().toLowerCase();
            const passwordIngresado = inputPassword.value;

            if (btnSubmit) {
                btnSubmit.disabled = true;
                btnSubmit.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Validando...`;
            }

            try {
                const response = await fetch(`${API_URL}/users/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ correo: correoIngresado, contrasena: passwordIngresado }),
                });

                const data = await response.json();

                if (!response.ok) {
                    alert(`❌ ${data.message || 'Correo institucional o contraseña incorrectos.'}`);
                    restaurarBoton();
                    return;
                }

                // Guardamos la sesión localmente
                localStorage.setItem('userRole', data.rol);
                localStorage.setItem('userEmail', data.correo);
                localStorage.setItem('userId', data.id_usuario);
                localStorage.setItem('userNombre', `${data.nombres || ''} ${data.apellidos || ''}`.trim());
                localStorage.setItem('isLoggedIn', 'true');

                const ruta = rutasPorRol[data.rol];
                if (ruta) {
                    window.location.href = ruta;
                } else {
                    alert(`El rol '${data.rol}' es correcto, pero su panel está siendo desarrollado por tus compañeros.`);
                    restaurarBoton();
                }
            } catch (error) {
                console.error('Error al iniciar sesión:', error);
                alert('⚠️ No se pudo conectar con el servidor. Verifica que el backend esté corriendo.');
                restaurarBoton();
            }
        });
    }

    function restaurarBoton() {
        if (btnSubmit) {
            btnSubmit.disabled = false;
            btnSubmit.innerText = 'Ingresar';
        }
    }
});
