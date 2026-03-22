const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

const title$$ = document.createElement('h1');
title$$.textContent = "Mis Álbumes Favoritos";
title$$.style.textAlign = "center";
title$$.style.color = "#333";

const container$$ = document.createElement('div');
container$$.style.maxWidth = "400px";
container$$.style.margin = "0 auto";
container$$.style.padding = "20px";
container$$.style.backgroundColor = "#f4f4f4";
container$$.style.borderRadius = "10px";

const ul$$ = document.createElement('ul');
albums.forEach(album => {
    const li$$ = document.createElement('li');
    li$$.textContent = album;
    li$$.style.padding = "10px 0"; 
    li$$.style.borderBottom = "1px solid #ddd";
    ul$$.appendChild(li$$);
});
container$$.appendChild(title$$);
container$$.appendChild(ul$$);

document.body.appendChild(container$$);
