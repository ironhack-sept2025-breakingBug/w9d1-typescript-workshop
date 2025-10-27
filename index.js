//
// String, Numbers and Booleans
//
var userName = 'alice';
var age = 30;
var isMarried = false;
//
// Implicit vs. explicit types
//
var amount1 = 20; // explict
var amount2 = 30; // implicit
//
// Unions
//
var statusCode;
statusCode = 200;
statusCode = "not found";
// statusCode = false; // error
//
// Functions
//
function calcTotal(a, b) {
    // ...
    return a + b;
}
var result = calcTotal(5, 10);
// 
// Arrays
// 
var numbers = [10, 20, 30]; // implicit
var employees = ["alice", "bob", "charlie"]; // explicit
numbers.push(40);
// numbers.push("50") // error
employees.push("daniel");
var player1 = {
    name: "cristiano",
    year: 1995,
};
var player2 = {
    name: "Leo",
    year: 1987,
    favDrink: "mate"
};
var usersArr = [
    { userName: "alice", age: 30 },
    { userName: "bob", age: 40, likesPizza: true },
];
usersArr.forEach(function (element, i, arr) {
    console.log(element.userName);
    // console.log(element.isLoggedIn); // error 
});
