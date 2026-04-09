//without an array
//let item1 = "milk"
//let item2 = "milo"
//let item3 = "rice"

//with an array
let items = ["miilk" , "milo" , "rice" , 1 , 2 , 4 , true]

console.log(items[0]);
console.log(items.length);
console.log(items[items.length-2]);

//forEach
let fruits = ["apple" , "banana" , "orange" , "grape" , "mango"]
let names = ["esther" , "john" , "doe" , "jane" , "smith"]

names.forEach(function(name){
    console.log("TECH_CRUSH_2026_COHORT_6 " + name) //named function
})
names.forEach((name) => {
    console.log("TECH_CRUSH_2026_COHORT_6 " + name) //arrow function
})

fruits.forEach(function(fruit){
    console.log("i eat " + fruit)
})


//map methods
let scores = [90 , 80 , 70 , 60 , 50]
let newScores = scores.map( (x) =>{
    //console.log("as a good teacher , i decided to add 5 marks to all my students")
    return x + 5
}) //arrow function
console.log(newScores)

let students = ["esther" , "john" , "doe" , "jane" , "smith"]

let nameTag = students.map(function(name){
    return "TECH_CRUSH_2026_COHORT_6 " + name
})
console.log(nameTag)

//arrow function
let add = [90 , 80 , 70 , 60 , 50]
let newAdd = add.map(price => price + 2);
console.log(newAdd)


//filter method
let jambscores = [200 , 250 , 300 , 150 , 180 , 280 , 290 , 100]

let passed = jambscores.filter((score)=>{
    return score >=200
})
console.log(passed)

let ages = [18 , 25 , 30 , 15 , 20 , 35 , 40]

let adults = ages.filter(function(age){
    return age >=18
})
console.log(adults)

//find method
const studentsNames = ["john", "ada", "doe", "chisom", "john", "jane", "smith"];
const found = studentsNames.find((name)=>{
    return name === "john"
});
console.log(found)

//reduce method
let cartPrices = [1500, 800, 2200, 450, 1000];

let total = cartPrices.reduce(function(accumulator, currentPrice){
    return accumulator + currentPrice;
}, 0);
console.log(total);

//arrow function version
let grandTotal = cartPrices.reduce((acc, price) => {
    return acc + price;
}, 0);
console.log(grandTotal)

let neAdd = scores.reduce((total, score) => total + score, 0);
console.log(newAdd)

//push(array), pop(string), shift(string), unshift(number)
let colors = ["red", "blue", "green"];
colors.push("yellow");

let lastColor = colors.pop();
console.log(colors);
console.log(lastColor);

let firstColor = colors.shift();
console.log(colors);
console.log(firstColor);

let newLength = colors.unshift("purple");
console.log(colors);
console.log(newLength);