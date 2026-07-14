(function () {
    // 1. Validamos las llaves en el almacenamiento local del navegador
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userRole = localStorage.getItem('userRole');

    // 2. Si NO ha iniciado sesión o el rol NO es administrador, lo expulsamos inmediatamente
    // (el backend devuelve el rol como "administrador", según la tabla usuarios)
    if (isLoggedIn !== 'true' || userRole !== 'administrador') {
        alert("🛑 Acceso denegado: Se requiere una sesión activa de Administrador.");

        // Al estar en la misma carpeta que index.html, subimos un nivel para ir a aut/login.html
        window.location.href = "../aut/login.html";
    }
})();
