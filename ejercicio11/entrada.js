function dividirOraciones(texto) {
    return texto.split(/[.!?]+/).filter(oracion => oracion.trim() !== "");
}

console.log(dividirOraciones("Hola. Cómo estás? Bien!"));