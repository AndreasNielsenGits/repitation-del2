const products = [
    {
        id: 1,
        name: "Feta",
        price: 42
    },
    {
        id: 2,
        name: "Brie",
        price: 16
    },
    {
        id: 3,
        name: "Gorganzola",
        price: 98
    },
    {
        id: 4,
        name: "11Gorganzola",
        price: 98
    }, {
        id: 45,
        name: "åst",
        price: 2000
    },
    {
        id: 5,
        name: "brie",
        price: 98
    }
]

// const sorted = products.toSorted(function (a, b) { //sorted sorts the same array // toSorted makes a new array
    //return a.name.lenght - b.name-length
    // return b.id - a.id 
 //});

//console.log(batmans[batman.indexOf(42)]) // finds the first element and can only find simple values. Can test if an element is in the array
//console.log(batman.findIndex(elemnt => elemnt.id === 1)) // for more advanced values

//console.log(batman.find(element => element === element.name === "Bruce Peter")) // case sensetive
//

//console.log(sorted)

/* function sortedName (a, b) { // small letters have higher value
    const nameA = a.name.toUpperCase();
    const nameB = b.name.toUpperCase();

    if (nameA < nameB) {
    return -1;
 }
 if(nameA > nameB) {
    return 1
 }
return 0
} //bubblesort 
*/

// console.log(products.map(product => product.name.toLowerCase())); // excecutes for every element 

console.log(products.length);

//Array.metode() måden man kan genkender metoder er parenteser

//purefunctions
