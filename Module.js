//callback implemtation: a function has another function's input
function add(a,b){
    return a+b;
}
function sub(a,b){
    return a-b;
}
function mul(a,b){
    return a*b;
}

//call back function
function calc(a,b,callback){
    return callback(a,b);
}
console.log(calc(20,30,mul));