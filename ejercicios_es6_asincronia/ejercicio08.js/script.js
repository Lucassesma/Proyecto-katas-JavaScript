let characters = [];
const startApp = async () => {
    const response = await fetch('https://thronesapi.com/api/v2/Characters')
    characters = await response.json();
    const select$$ = document.querySelector('#character-select');

    characters.forEach(character => {
        const option$$ = document.createElement('option');
        option$$.value = character.id;
        option$$.textContent = character.fullName;
        select$$.appendChild(option$$);
    });
}

const select$$ = document.querySelector('#character-list');
const img$$ = document.querySelector('.character-image');

select$$.addEventListener('change', (event) =>{
    const idSeleccionado = event.target.value;
})

const encontrado = characters.find(char => char.id == idSeleccionado);

if (encontrado) {
    img$$.src = encontrado.imageUrl;
}
startApp();