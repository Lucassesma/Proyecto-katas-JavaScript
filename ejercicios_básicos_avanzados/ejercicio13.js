const names = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];
function nameFinder(nameList,nametofind) {
    for (let i = 0; i < nameList.length; i++){
        const elemento = nameList[i];
        if (elemento === nametofind ){
        return (true + ", posicion: " + i);
    }   
}
    return false;
}
console.log(nameFinder(names))