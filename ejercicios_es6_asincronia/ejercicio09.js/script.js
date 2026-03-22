//Paso 1 . Linkear con la api para tener toda la información. Paso 2. Sacar de la api la información que queremos (imagenes, nombres...)Paso 3. Hacer que cada vez que se abra la pagina salga un pokemon. Paso 4. Hacer que cada vez que se recargue salga uno nuevo
const startApp = async () => {
    const randomId = Math.floor(Math.random() * 151) + 1;
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
    const pokemonData = await response.json();
    const img$$ = document.querySelector('.random-image');
    img$$.src = pokemonData.sprites.other['official-artwork'].front_default;
    console.log("¡Ha aparecido un " + pokemonData.name + "!");
};
startApp();