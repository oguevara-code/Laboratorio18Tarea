async function CargarUsuario() {
    try {
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/users/2");
        const data = await respuesta.json();

        document.getElementById("info").innerHTML =
            "<strong>Nombre:</strong> " + data.name + "<br>" +
            "<strong>Email:</strong> " + data.email + "<br>" +
            "<strong>Ciudad:</strong> " + data.address.city;
    } catch (error) {
        console.error("Error al cargar usuario", error);
    }
}

document.getElementById("btnCargar").addEventListener("click", CargarUsuario);