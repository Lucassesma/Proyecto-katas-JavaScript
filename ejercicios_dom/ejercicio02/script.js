const div = document.createElement('div');
document.body.appendChild(div)
///
const div2 = document.createElement('div');
const p = document.createElement('p');
div2.appendChild(p);
document.body.appendChild(div2)
///
const div3 = document.createElement('div');
for (let i = 0; i < 6; i++) {
    const p2 = document.createElement('p');
    div3.appendChild(p);
}
document.body.appendChild(div3);
///
const p3 = document.createElement('p');
p3.textContent = 'Soy dinámico!';
document.body.appendChild(p3)
///
const h2 = document.querySelector('h2.fn-insert here');
h2.textContent = 'Wubba Lubba dub dub';
///
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
const lista = document.createElement('ul');
apps.forEach ((app) => {
    const li = document.createElement('li');
    li.textContent = app;
    ul.appendChild(li);
})
document.body.appendChild(lista)
///
const elementosParaBorrar = document.querySelectorAll('.fn-remove-me');
elementosParaBorrar.forEach((elemento) =>{
    elemento.remove();
})
///
const pEnMedio = document.createElement('p');
pEnMedio.textContent = 'Voy en medio!';
const todosLosDivs = document.querySelectorAll('div');
todosLosDivs[0].insertAdjacentElement('afterend', pEnMedio);
///
const contenedores = document.querySelectorAll('div.fn-insert-here');
contenedores.forEach((div) => {
    const pInterior = document.createElement('p');
    pInterior.textContent = 'Voy dentro!';
    div.appendChild(pInterior);
})