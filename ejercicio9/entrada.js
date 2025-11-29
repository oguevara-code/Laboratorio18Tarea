function encontrarURLs(texto) {
    const regex = /https:\/\/[^\s]+/g;
    return texto.match(regex);
}

console.log(encontrarURLs("Visita https://google.com o http://facebook.com"));