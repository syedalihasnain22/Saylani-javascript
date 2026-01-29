// //Array

// let cleanestCities = ["Lahore", "Islamabad ", " Kashmire"]


// let cityToCheck = "karachi"

// // flag variable not found 


// let isCleanCity = false;

// for (var i = 0; i < cleanestCities.lengt; i++) {
//     if (cityToCheck === cleanestCities[i]) {
//         isCleanCity = true
//         alert("wow" + cityToCheck + "is Super clean")
//     }
// }
// if (isCleanCity === false) {
//     alert(cityToCheck + "is not on the cleanest cities")
// }

// let favouriteFruits = ["mango", "apple", "banana", "strawberry", "orange"];

// let fruitToFind = "banana";

// for (let i = 0; i < favouriteFruits; i++) {
//     if (fruitToFind === favouriteFruits[i]) {
//         foundIt = true;
//         alert("wow" +
//             fruitToFind + "is my favourite fruit.")
//     }
// }

// if (foundIt === false) {
//     alert(fruitToFind = "this is not my favoruite fruit")
// }




// // 

// let favouriteFruits = ["apple", "mango", "banana", "strawberry"];

// let fruitTofind = "mango";

// // flag variable
// let foundIt = false; //var

// // loop
// for (let i = 0; i < favouriteFruits.length; i++) {
//     if (fruitToFind === favouriteFruits[i]) {
//         foundIt = true;
//         alert("Wow! " + fruitToFind + " is my favourite fruit.")
//     }
// }

// if (foundIt === false) {
//     alert(fruitToFind + " this is not my favourite friut")
// }



// 
// function generateNames() {

//     var firstNames = ["BlueRay ", "Upchuck ", "Lojack ", "Gizmo ", "Do-Rag "];
//     var lastNames = ["Zzz", "Burp", "Dogbone", "Droop"];
//     var fullNames = [];

//     for (var i = 0; i < firstNames.length; i++) {
//         for (var j = 0; j < lastNames.length; j++) {
//             fullNames.push(firstNames[i] + lastNames[j]);
//         }
//     }

//     var result = document.getElementById("result");
//     result.innerHTML = "";

//     for (var k = 0; k < fullNames.length; k++) {
//         result.innerHTML += "<li>" + fullNames[k] + "</li>";
//     }
// }


// let animals = ["cat", "dog"];
// let sounds = ["says meow", "says woof", "says Bark"]



// console.log(phrases)

// for (let i = 1; i <= 4; i++) {
//     let line = ""
//     for (j = 1; j <= 5; j++) {
//         line = line + (i * j) + "/t"
//     }
//     console.log(line)}


let city = "KARACHI";
let small = city.toLocaleLowerCase();

console.log(small);

let city0 = "islamabad";
let big = city.toLocaleUpperCase();

console.log(big);



var cityToCheck = prompt("Enter your city")

cityToCheck = cityToCheck.toLocaleLowerCase();

var cleanestCities = ["Islamabad", "Karachi", "Lahore"]


for (var i = 0; i <= 4; i++) {
    if (cityToCheck === cleanestCities[i]) {
        alert("It's one of the cleanest cities");
    };

};