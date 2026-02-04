
function Task1(){
    console.log("Task 1 started");

    let start = Date.now();
    let end = start + 4000;

    while(Date.now() < end){
        // Simulating a blocking task
    }
    console.log("Task 1 completed");
}
function Task2(){
    console.log("Task 2 started");

    let start = Date.now();
    let end = start + 2000;

    while(Date.now() < end){
        // Simulating a blocking task
    }
    console.log("Task 2 completed");
}
function Task3(){
    console.log("Task 3 started");

    let start = Date.now();
    let end = start + 1000;

    while(Date.now() < end){
        // Simulating a blocking task
    }
    console.log("Task 3 completed");
}
Task1();
Task2();
Task3();