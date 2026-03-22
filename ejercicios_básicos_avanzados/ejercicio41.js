function rollDice (numeroCaras) {
    let resultado = Math.floor(Math.random() * numeroCaras) + 1;
    return ("Ha salido un " + resultado)
}
console.log(rollDice(4))
console.log(rollDice(20))