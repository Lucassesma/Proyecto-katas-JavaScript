const { createElement } = require("react");

const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
const lista = document.createElement('ul');
countries.forEach(country => {
    const li = document.createElement('li');
    sublistas.textContent = country;
    lista.appendChild(li);
})
document.body.appendChild(lista);
///
const borrar = document.querySelectorAll('.fn-remove-me')
borrar.forEach(elemento => {
    elemento.remove()
});
///
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const container = document.querySelector('[data-function="printHere"]')
const lista2 = document.createElement('ul')
cars.forEach(car => {
    const li = document.createElement('li');
    li.textContent = car;
    lista2.appendChild(li);
});
container.appendChild(lista2);
///
const countries2 = [
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];
countries2.forEach(country2 => {
    const containerDiv = document.createElement('div');
    const title = document.createElement('h4');
    title.textContent=country2.title;
    const img = document.createElement('img');
    img.src = country2.imgUrl;
    containerDiv.appendChild(title);
    containerDiv.appendChild(image);
    document.body.appendChild(containerDiv);
});
///
const boton = document.createElement('button');
boton.textContent ='Eliminar el último'
document.body.appendChild(boton);
boton.addEventListener('click', () => {
    const containerDivs = document.querySelectorAll('div')
    if(containerDivs.length > 0 ){
        const ultimaPosicion = containerDivs[containerDivs.length - 1];
        ultimaPosicion.remove();
    }
});
///
countries.forEach(country => {
    const div$$ = document.createElement('div')
    const titles$$ = document.createElement('h4')
    titles$$.textContent = country.title;
    const img$$ = document.createElement('img')
    img$$.src = country.imgUrl;
    const btn$$ = document.createElement('button');
    btn$$.textContent = 'Eliminar este elemento';
    btn$$.addEventListener('click', () => {
        div$$.remove();
    });
    div$$.appendChild(title$$);
    div$$.appendChild(img$$);
    div$$.appendChild(btn$$);

    document.body.appendChild(div$$);
});