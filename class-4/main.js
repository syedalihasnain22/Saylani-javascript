// let age = 18;
// let score = '95';
// let marks = 95;


// console.log(age > 17) // True
// console.log(age >= 18) // True
// console.log(age < 16) // False
// console.log(score == marks) // True
//     // string "95" == number 95
// console.log(score === marks) // False
//     // string "95" === number 95


// console.log(score !== 100) // true
// console.log(score !== marks) // True



// let isAdult = age >= 18;

// console.log(isAdult)




function checkAge() {
    let age = Number(document.getElementById("ageinput").value);


    let resultElement = document.getElementById("result");

    if (age === '' || isNaN(age)) {
        resultElement.innerHTML = 'Please Enter a valid age '
    }

    let age = Number(ageinput)

}