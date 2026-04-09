//classwork
let numbers = [1 , 2 , 3 , 4 , 5]
let newNumber = numbers.map( (x) =>{
    //console.log("as a good teacher , i decided to add 5 marks to all my students")
    return x * 2
}) //arrow function
console.log(newNumber)

//filter method
let scores = [250 , 300 , 350 , 200, 400, 180 , 160]

let passed = scores.filter((score)=>{
    return score >=300
})
console.log(passed)

//reduce method
let sum = [2000, 3000, 400, 100, 600];

let total = sum.reduce(function(accumulator, currentPrice){
    return accumulator + currentPrice;
}, 0);
console.log(total);

//push, pop,
let colors = ["blue", "yellow", "red"];
let add = colors.push("green");
console.log(add)

let lastColor = colors.pop();
console.log(colors);
console.log(lastColor);

