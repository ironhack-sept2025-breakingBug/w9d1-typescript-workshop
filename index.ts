
//
// String, Numbers and Booleans
//

let userName: string = 'alice'
let age: number = 30
let isMarried: boolean = false

//
// Implicit vs. explicit types
//
let amount1: number = 20; // explict
let amount2 = 30; // implicit

//
// Unions
//
let statusCode: number | string;

statusCode = 200
statusCode = "not found"
// statusCode = false; // error


//
// Functions
//
function calcTotal(a: number, b: number): number {
    // ...
    return a + b
}

let result = calcTotal(5, 10)


// 
// Arrays
// 

const numbers = [10, 20, 30]; // implicit
const employees: string[] = ["alice", "bob", "charlie"]; // explicit

numbers.push(40)
// numbers.push("50") // error

employees.push("daniel")
// employees.push(50) // error


// 
// Type aliases
// 

type Player = {
    name: string,
    year: number,
    favDrink?: string
}


const player1: Player = {
    name: "cristiano",
    year: 1995,
}

const player2: Player = {
    name: "Leo",
    year: 1987,
    favDrink: "mate"
}



// 
// Type aliases (example 2)
// 

type User = {
    userName: string,
    age: number,
    likesPizza?: boolean
}

const usersArr: User[] = [
    {userName: "alice", age: 30},
    {userName: "bob", age: 40, likesPizza: true},
]

usersArr.forEach((element, i, arr) => {
    console.log(element.userName);
    // console.log(element.isLoggedIn); // error 
})