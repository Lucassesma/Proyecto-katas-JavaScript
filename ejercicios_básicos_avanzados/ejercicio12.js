const duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda'
];
function removeDuplicates(list) {
    const uniqueElements = [];
    for(let i = 0; i < list.length; i++){
        const elemento = list[i];
        if (!uniqueElements.includes(elemento)){
            uniqueElements.push(elemento)
        }
    }
return uniqueElements
}
console.log(removeDuplicates(duplicates))