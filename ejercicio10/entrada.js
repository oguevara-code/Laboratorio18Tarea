function quitarEtiquetasHTML(texto) {
    const regex = /<\/?[^>]+>/g;
    return texto.replace(regex, "");
}

console.log(quitarEtiquetasHTML("<h1>Hola</h1>"));