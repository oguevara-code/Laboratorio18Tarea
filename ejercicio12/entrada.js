function validarFecha(fecha) {
    const regex = /^([0-2][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
    return regex.test(fecha);
}

console.log(validarFecha("31/12/2025"));
console.log(validarFecha("32/12/2025"));
console.log(validarFecha("1/1/2025"));