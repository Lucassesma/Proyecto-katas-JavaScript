const boton1 = document.createElement('button');
boton1.id = 'btnToClick';
boton1.textContent = 'Button to click'
document.body.appendChild(boton1);
boton1.addEventListener('click', (event) => {
    console.log(event)             
})
///
const inputFocus = document.querySelector('.focus');
inputFocus.addEventListener('focus', () => {
    console.log(inputFocus.value)
})
///
const inputValue = document.querySelector('.value')
inputValue.addEventListener('input', () =>{
    console.log(inputValue.value)
})
