//syntax error
//let add = (5 + 3
//console.log(add)

//reference error
//let myame = "amina"
//console.log(myName)

//type error
//let age = 25;
//console.log(age.toUpperCase())

//try and catch
try{
    let result = 10/0
    console.log(result);
    undefinedFunction();
    console.log("this line will not run");
}catch (error){
    console.log("an error occured:" + error);
}

console.log("the program continues here.");

try{
    let age = 124
    console.log(age.length());

}catch (error){
    console.log("an error occured:" + error.message);
}


//finally block
function loadUserData(userId){
    console.log("starting to load data...");
    try{
        if (!userId.startsWith("BAD")){
            throw new Error("user ID must start with BAD");
        }
        console.log("data loaded for user:" + userId);
    }catch (error){
        console.log("failed:" + error.message);
    } finally {
        console.log("loading complete. closing connection.") //always runs
    }
}

loadUserData("BAD-1234"); // data loaded for user: 5 --> loading complete.
//loadUserData(-1); //failed: user id must be... --> loading complete.
