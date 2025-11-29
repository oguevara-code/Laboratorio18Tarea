async function cargarUsuarios() {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const usuarios = await res.json();
        console.log("Nombres de usuarios:");
        usuarios.forEach(u => console.log(u.name));
    } catch (err) {
        console.error("Error:", err);
    }
}

cargarUsuarios();   