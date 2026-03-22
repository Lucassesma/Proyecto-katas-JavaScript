const mutants = [
  { name: 'Wolverine', power: 'regeneration' },
  { name: 'Magneto', power: 'magnetism' },
  { name: 'Professor X', power: 'telepathy' },
  { name: 'Jean Grey', power: 'telekinesis' },
  { name: 'Rogue', power: 'power absorption' },
  { name: 'Storm', power: 'weather manipulation' },
  { name: 'Mystique', power: 'shape-shifting' },
  { name: 'Beast', power: 'superhuman strength' },
  { name: 'Colossus', power: 'steel skin' },
  { name: 'Nightcrawler', power: 'teleportation' }
];

function findMutantByPower(mutants, power) {
    let encontrado = false;
    for (let i = 0; i < mutants.length; i++){
        if (mutants[i].power === power){
            encontrado = true
        }
    }
if (encontrado){
    return ("Mutante encontrado con el poder"  + power)
} else {
    return ("No se encontró ningún mutante con ese poder")
}
}
console.log(findMutantByPower(mutants, 'telepathy'));