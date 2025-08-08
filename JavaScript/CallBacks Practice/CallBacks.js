// Create a function calculator(num1, num2, operation) that takes two numbers and a callback function operation.
// The operation callback will perform addition, subtraction, multiplication, or division based on what you pass.
// function calculator(num1,num2,operation){
// return operation(num1,num2);
// }


// function addition(num1,num2){
// return num1+num2;
// }
// function subtraction(num1,num2){
// return num1-num2;
// }
// function multiplication(num1,num2){
// return num1*num2;
// }
// function division(num1,num2){
// return num1/num2;
// }

// console.log(calculator(12,8,addition));
// console.log(calculator(12,8,multiplication));

// Simulate a traffic light system using setTimeout and callbacks. The system should:

// Show "Red Light" for 3 seconds

// Then "Yellow Light" for 1 second

// Then "Green Light" for 2 seconds

// Then repeat (optional, if you want extra challenge)

// function showLight(color, time, callback){
//     console.log(color);
//     setTimeout(callback,time);
// }
// showLight("Red", 3000, () => {
//   showLight("Yellow", 1000, () => {
//     showLight("Green", 2000, () => {
//       console.log("Cycle Complete");
//     });
//   });
// });

// function placeOrder(product,callback){
// console.log(`Order placed for ${product}.`);
// setTimeout(callback,1000);
// }

// function verifyOrder(){
// console.log("Verifying Your Order....");
// setTimeout(callback, 1000);
// }

// function processPayment(){
//     console.log("Processing payment...");
//   setTimeout(callback, 1000);
// }

// function showConfirmation() {
//   console.log("Order confirmed! Thank you for shopping.");
// }
// placeOrder("headPhones",()=>{
//     verifyOrder(()=>{
//        processPayment(()=>{
//            showConfirmation();
//        });
//     });
// });

// // Function 1

// function sum (a,b){
//     console.log(a+b);
// }
// sum(2,8);


// // Function 2

// function towardsUpperCase(input){
// console.log(input.toUpperCase());
// }
// towardsUpperCase("this is input.");

// // Function 3

// let arrayList =[654,123,432,678,962];
// function returnFirst(arr){
// console.log(arr[0]);
// } 

// returnFirst(arrayList);

// function showMessage(){
//     console.log("sum completed.");
// }

// function sum (a,b,callback){
//     console.log(a+b);
//     showMessage();
// }
// sum(2,8,showMessage);


// function printMessage(){
// console.log("First element of list is displayed.")
// }

// let arrayList = [654,123,432,678,962];
// function returnFirst(arr,callback){
// console.log(arr[0]);
// callback();
// }
   
// returnFirst(arrayList,printMessage);


//CallBacks Final Asiignment

// function signUp(fullName,callback){
//     console.log("Saving User Details.");
//     setTimeout(callback,4000);
// }

// function sendingVerifiication(callback){
// console.log("Sending Verification Email.");
// setTimeout(callback,3000);
// }

// function verifingData(callback){
//     console.log("Your data has been verified Successfully.");
//     setTimeout(callback,2000);
// }
// function welcome(){
//     console.log("Welcome to our Portal.")
// }

// signUp("MuhammadAmmar",()=>{
//     sendingVerifiication(()=>{
//         verifingData(()=>{
//             welcome();
//         });
//     });
// });

