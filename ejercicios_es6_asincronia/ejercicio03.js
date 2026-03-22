const users = [
	{id: 1, name: 'Abel'},
	{id:2, name: 'Julia'},
	{id:3, name: 'Pedro'},
	{id:4, name: 'Amanda'}
];
const names = users.map(user => user.name);
console.log(names)
///
const users2 = [
	{id: 1, name: 'Abel'},
	{id:2, name: 'Julia'},
	{id:3, name: 'Pedro'},
	{id:4, name: 'Amanda'}
];
const names2 = users2.map(user2 => {
    if (user2.name.startsWith("A")){
        return 'Anacleto'
    }
return user2.name;
});
///
const cities = [
	{isVisited:true, name: 'Tokyo'},
	{isVisited:false, name: 'Madagascar'},
	{isVisited:true, name: 'Amsterdam'},
	{isVisited:false, name: 'Seul'}
];
const visitados = cities.map(visiteds2 => {
    if(visiteds2.isVisited === true){
        return visiteds2.name + '(Visitado)'
    } else {
        return visiteds2.name
    }
});