const capitals = {
  Spain: 'Madrid',
  France: 'Paris',
  Italy: 'Rome',
  Germany: 'Berlin',
  Portugal: 'Lisbon',
  Poland: 'Warsaw',
  Greece: 'Athens',
  Austria: 'Vienna',
  Hungary: 'Budapest',
  Ireland: 'Dublin'
};

function getCapital(country) {
    for (const key in capitals) {
        if (key === country) {
            return capitals[key];
        }
    }
    return "El país no se encuentra en la lista";
}
console.log(getCapital('Spain'));
console.log(getCapital('Austria'));
console.log(getCapital('Japan'));