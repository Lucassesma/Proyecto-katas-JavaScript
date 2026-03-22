const words = [
  'code',
  'repeat',
  'eat',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code'
];
function repeatCounter(list) { 
    const count = {};
    for (let i = 0; i < list.length; i++){
        const elemento = list [i];
        if (count[elemento]){
            count[elemento]++;
        } else {
            count[elemento] = 1
        }
    }
    return count
}
console.log(repeatCounter(words))