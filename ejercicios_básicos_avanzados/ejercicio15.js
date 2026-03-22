const products = [
  "Camiseta de Metallica",
  "Pantalón vaquero",
  "Gorra de beisbol",
  "Camiseta de Basket",
  "Cinturón de Orión",
  "AC/DC Camiseta",
];

function contarCamiseta(list){
    for (let i = 0; i < list.length; i++){
        const elemento = list[i];
        if (elemento.includes("Camiseta")){
            console.log(elemento)
        }
    }
}
contarCamiseta(products);