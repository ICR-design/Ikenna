//Q1 array of numberes
const numbers = [2, 4, 6, 8, 10];
//loop through each number using forEach
numbers.forEach(function(numb){
    console.log(numb * 2) //multiply each number by 2
});

//Q2 array of names
const names = ["Esther", "John", "Luke", "Ada"];
//loop through each name
names.forEach(function(name){
    console.log("Hello " + name + "!");
});


//Q3 array of numbers
const numbs = [1, 2, 3, 4, 5];
//use map to create a new array
const squaredNumbs = numbs.map(function(num){
    return num * num;
});
console.log(squaredNumbs);

//Q4 array of prices
const prices = [100, 200, 300];
//use map to apply 10% discount
const discountedPrices = prices.map(function(price){
    //subtract 10% from each price
    return price - (price * 0.10);
})
console.log(discountedPrices);


//Q5 array of numbers
const numberes = [5, 12, 8, 20, 3];
//use filter to get numbers greated than 10
const greaterThanTen = numberes.filter(function(num){
    return num > 10;
})
console.log(greaterThanTen);

//Q6 array of ages
const ages = [15, 22, 17, 30, 18];
//use filter to get ages 18 and above
const adults = ages.filter(function(age){
    //keep only ages that are 18 and above
    return age >= 18;
})
console.log(adults);


//Q7 array of numbers
const numbered = [10, 15, 20, 25, 30];
//first filter numbers greater than 20, then, use map to double the remaining numbers
const result = numbered
    .filter(function(num){
        //keep numbers greater than 20
        return num > 20;
    })
    .map(function(num){
        //double each remaining number
        return num * 2;
    });
    console.log(result);