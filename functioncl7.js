//without parameter
function greet(){
    console.log("welcome back, Esther");
}

greet();

//with parameter
function farewell(name){
    console.log("see you again" + name);
}

farewell(" esther");

//if there is no return statement in your function, there is no need for your console.log to be outside
function add(){
    let a = 5;
    let b = 10;
    return a + b
}
console.log(add())

function addition(a , b){
    return a + b
}
console.log(addition(2 , 3))
console.log(addition(4 , 7))


function isAdult(age){
    return age >= 18
}
console.log(isAdult(20))
console.log(isAdult(16))