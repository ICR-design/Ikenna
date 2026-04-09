//if-else statements
let userage = 21;
if (userage>=18){
    console.log("welcome to club 9ja");
}else{
    console.log("sorry, you are not allowed to enter");
}


let gender = "other";

if (gender === "female"){
    console.log("welcome to the ladies section");
}else if(gender === "male"){
    console.log("welcome to the male section");
}else if(gender === "other"){
    console.log("welcome to the other section");
}else{
    console.log("we don't know where you belong");
}


let username = "esther";
let password = "password123";

if(username === "esther" && password === "password123"){
    console.log("login successful")
}else if (username === "esther" || password === "password123"){
    console.log("username or password is incorrect")
}else{
    console.log("login failed")
}


let election = 18;
if (userage>=18){
    console.log("you can vote");
}else{
    console.log("sorry, you cannot vote");
}


let userAge = 18;
if (userAge >= 18){
    console.log("you are welcome to the club");
}else if(userAge <=17, userAge >=10){
    console.log("you are still young to enter the club");
}else{
    console.log("error 405");
}
