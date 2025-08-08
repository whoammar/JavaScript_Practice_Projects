// function printSum(a,b){
//    console.log(a+b)
// }
// printSum(12,8);


//ArrowFunctions
// const sum = (a,b)=>{
//     console.log(a+b);
// }

// sum(12,8);

//Create a functions That takes String as parameter
// let count = 0;
// function IdentifyVowels(str){
//    for(let char of str){
//     if(char === "A" ||char ===  "E"||char === "I"||char === "O"|| char === "U"){
//        count++;
//     }
//    }
//    console.log(count);
// }
// IdentifyVowels("APNA COLLEGE");

// let count=0;
// let counter = (str)=>{
//     for(let char of str){
//     if(char === "A" ||char ===  "E"||char === "I"||char === "O"|| char === "U"){
//        count++;
//     }
//    }
//    console.log(count);
// }
// counter("AEIOUAEIOU");

// let arr = [1,9,32,33,66,11,22,43];

// arr.forEach((val)=>{
//     console.log(val-1)
// });

//Print the square of a number using For Each 
// let arry = [2,4,6,8,10,1214,16];
// let squareResult;
// arry.forEach(function squarePrint(val){
//     squareResult =  (val*val);
//     console.log(squareResult);
// });

// let arry = [101,999,735,674];

// let output = arry.reduce((Pvalue,Nvalue)=>{
//     return Pvalue > Nvalue ?Pvalue : Nvalue;
// });
// console.log(output);

//topeers sorting 
// arrayOfMarks = [87,56,69,34,20,99,89,58,85,92,97,98];
// let ToppersArray = arrayOfMarks.forEach((element) => {
//     if(element>90){
//         return element;
//     }
// });
// console.log(ToppersArray);

// New Prompt Array

let n = prompt("Enter The Value Of n: ");
let ArrayOfNumbers=[];
for(let i=1;i<=n;i++){
ArrayOfNumbers.push(i); 
}
console.log(ArrayOfNumbers);

 let sum  = ArrayOfNumbers.reduce((Pvalue,CValue)=>{
    return Pvalue+CValue;
});
console.log(sum);
