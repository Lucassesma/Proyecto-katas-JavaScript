const pointsList = [32, 54, 21, 64, 75, 43]
const copia = [...pointsList];
///
const toy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const copia2 = {...toy};
///
const pointsList2 = [32, 54, 21, 64, 75, 43];
const pointsLis2 = [54,87,99,65,32];
const nuevoArray = [...pointsList2, ...pointsLis2];
///
const toy2 = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyUpdate = {lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk']}
const fusion = {...toy, ...toyUpdate};
///
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];
const indiceAEliminar = 2;
const colors2 = {
...colors.slice(0, indiceAEliminar), 
...colors.slice(indiceAEliminar + 1)
}