const tracks = [
  { title: 'Enter Sandman', genre: 'Metal' },
  { title: 'Back in Black', genre: 'Rock' },
  { title: 'Bohemian Rhapsody', genre: 'Rock' },
  { title: 'Blinding Lights', genre: 'Pop' },
  { title: 'Old Town Road', genre: 'Country' },
  { title: 'Smells Like Teen Spirit', genre: 'Grunge' },
  { title: 'Bad Guy', genre: 'Pop' },
  { title: 'Thunderstruck', genre: 'Rock' },
  { title: 'Hotel California', genre: 'Rock' },
  { title: 'Stairway to Heaven', genre: 'Rock' }
];
const generos = {
    metal: [],
    rock: [],
    pop: [],
    country: [],
    grunge: [],
}
for (let i = 0; i < tracks.length; i++) {
    const track = tracks[i]
    if (track.genre === "Metal"){
        generos.metal.push(track)
    } else if (track.genre === "Rock"){
        generos.rock.push(track)
    } else if (track.genre === "Pop"){
        generos.pop.push(track)
    } else if (track.genre === "Country"){
        generos.country.push(track)
    } else if (track.genre === "Grunge"){
        generos.grunge.push(track)
    }
}
console.log(generos);