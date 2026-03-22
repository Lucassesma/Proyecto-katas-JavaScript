const input = document.querySelector('input [data-function="toFilterStreamers"]');
// Así debería quedar la estructura
input.addEventListener("input", (event) => {
    const busqueda = event.target.value;
    console.log(busqueda); 
});

const filteredStreamers = streamers.filter((streamer) => {
    const nameLower = streamer.name.toLowerCase();
    const searchLower = busqueda.toLowerCase();
    return nameLower.includes(searchLower);
});
console.log(filteredStreamers);