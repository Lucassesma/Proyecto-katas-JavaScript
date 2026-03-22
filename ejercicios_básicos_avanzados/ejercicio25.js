const movies = [
  { title: 'The Matrix', releaseYear: 1999 },
  { title: 'Star Wars: Episode IV – A New Hope', releaseYear: 1977 },
  { title: 'Inception', releaseYear: 2010 },
  { title: 'Jurassic Park', releaseYear: 1993 },
  { title: 'The Shawshank Redemption', releaseYear: 1994 },
  { title: 'Pulp Fiction', releaseYear: 1994 },
  { title: 'Avatar', releaseYear: 2009 },
  { title: 'The Dark Knight', releaseYear: 2008 },
  { title: 'Fight Club', releaseYear: 1999 },
  { title: 'Forrest Gump', releaseYear: 1994 }
];

const peliculasAntes2000 = [];
const peliculasDespues2000 =[];
for (let i = 0; i < movies.length; i++){
    const movie = movies[i]
    if (movie.releaseYear < 2000){
        peliculasAntes2000.push(movie)
    } else{
        peliculasDespues2000.push(movie)
    }
}
console.log("Las peliculas de antes del 2000 son :", peliculasAntes2000 )
console.log("Las pelicuas de despues del 2000 son :", peliculasDespues2000)