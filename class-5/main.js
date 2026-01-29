//  && AND Both conditions should be true  ---- saturday && 9 to 11 true
//  || OR only one  conditioncan be true ---- saturday  || sunday

// weight = 250;
// time = 7;

// if (weight >= 300 || time < 6) {
//     console.log("true")
// } else {
//     console.log("false ")
// }


// nested conditions

// if (condition1) {
//     // agar condition1 true hogi tu yai console chal jaye ge 
//     connsole.log(condition1)
//     if (condition2) {
//         // age condition2 true hogi tu  yeh wala console chalega
//     }
// }




// let age = 18;
// let hasTicket = true;
// let gender = "female";

// if (age >= 18) { // condition 1
//     // yai console tb chlai ga jab condtion 1 true hogi

//     console.log("you are eligible to watch movie")
//     if (hasTicket) { // condition 2
//         // yeh console tab chlega jab condition2 true hogi
//         console.log("great you have ticket end your age is ok")


//         if (gender === "female") { // condition 3
//             console.log("great you are female you have ticket and your age is ok")
//         } else {
//             // age condition 3 false hogi tu yai chali ga 
//             console.log()
//         }
//     }
// }


let age = prompt("Enter your age: ")
let weight = prompt("Enter your weight: ")
let gender = prompt("Enter your gender: ")
let height = prompt("Enter your height: ")


if (age >= 18) {
    console.log("Good! now you are write your weight")


    if (weight >= 70) {
        console.log("Nice! now you are write your gender")
    } else {
        console.log("Your weight must be at least 70–80 to join the gym. Sorry")
    }


    if (gender === "female " || gender === "male ") {
        console.log("awesome! Now add your height, then you will become a part of our gym")
    } else {
        console.log(gender)
    }

    if (height >= 6.1) {
        console.log("Height ")
    } else {
        console.log("Your height atleast 6.1 or 5")
    }
} else {
    console.log("sorry you are not eligible")
}