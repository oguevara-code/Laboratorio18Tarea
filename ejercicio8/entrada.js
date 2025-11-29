function validarPassword(password) {
    const regex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;
    return regex.test(password);
}

console.log(validarPassword("Hola1234")); 
console.log(validarPassword("hola1234")); 
console.log(validarPassword("HOLA1234"));  