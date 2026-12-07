function operate (a,b , callback){
    return callback (a,b)
}

function add(a,b){
    return a+b;
};

function subtruct (a,b){
    return a-b;
};

function multiply(a,b){
    return a*b;

}
function divide(a,b){
    return a/b;
}

console.log("addition  " ,operate (3,5 ,add));
console.log("subtruct " ,operate(34,6,subtruct));
console.log("multiply",operate(2,5,multiply) );
console.log("divide",operate(34,2,divide));