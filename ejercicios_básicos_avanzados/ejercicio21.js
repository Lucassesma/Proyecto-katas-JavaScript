const users = [
  { name: "Tony", years: 43 },
  { name: "Peter", years: 18 },
  { name: "Natasha", years: 14 },
  { name: "Bruce", years: 32 },
  { name: "Khamala", years: 16 },
];
const menoresEdad = []
const mayoresEdad = []
for (const user of users) {
    if(user.years < 18) {
        menoresEdad.push(user.name)
    } else {
            mayoresEdad.push(user.name)
        }
    }

console.log("Menores :", menoresEdad)
console.log("Mayores :", mayoresEdad)