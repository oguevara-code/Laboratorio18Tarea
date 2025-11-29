function cargarUsuario() {
    fetch("https://jsonplaceholder.typicode.com/users/2")
        .then(res => res.json())
        .then(data => {
            document.getElementById("info").innerHTML = `
                <strong>Nombre:</strong> ${data.name} <br>
                <strong>Email:</strong> ${data.email} <br>
                <strong>Ciudad:</strong> ${data.address.city}
            `;
        })
        .catch(err => console.error("Error:", err));
}

document.getElementById("btnCargar").addEventListener("click", cargarUsuario);