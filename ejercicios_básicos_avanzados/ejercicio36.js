const actors = [
  { name: 'Leonardo DiCaprio', born: 1974 },
  { name: 'Tom Hanks', born: 1956 },
  { name: 'Meryl Streep', born: 1949 },
  { name: 'Brad Pitt', born: 1963 },
  { name: 'Johnny Depp', born: 1963 },
  { name: 'Scarlett Johansson', born: 1984 },
  { name: 'Jennifer Lawrence', born: 1990 },
  { name: 'Denzel Washington', born: 1954 },
  { name: 'Morgan Freeman', born: 1937 },
  { name: 'Cate Blanchett', born: 1969 }
];

const nuevoArray = [];

function calculateActorsAges(actors) {
    let edadActual = 0;
    for (let i = 0; i < actors.length; i++){
        if (actors[i].born > 0){
            edadActual = 2026 - actors[i].born
            nuevoArray.push(actors[i].name + ": " + edadActual + " años");
        }
    }
    return nuevoArray;
}
calculateActorsAges(actors);
console.log(nuevoArray);
