
//question 1

// "use strict";
// const numbers = [123,876,999,100,653,725,700,800,400];
// let sum = 0;
// let lengthOfArray = numbers.length;
// for(let i = 0; i < lengthOfArray ; i++){
//    sum = sum + numbers[i];
// }
// console.log(`Sum Of The Array: ${sum}`)


// question 2

//   const numbers = [123,876,999,100,1000,653,3000,725,700,800,400];
//   let largestNum = numbers[0];
//   let lengthOfArray = numbers.length;

//   for(let i = 0; i < lengthOfArray ; i++){
//     if(numbers[i]>numbers[i+1] && numbers[i]> largestNum){
//         largestNum = numbers[i];
//     }else if(numbers[i]<numbers[i+1] && numbers[i+1]> largestNum){
//         largestNum = numbers[i+1];
//     }
// }
// console.log(largestNum);

// question 3

// const numbers = [123,876,999,100,1000,653,3000,725,700,800,400];

// let length = (numbers.length) - 1;

// let reversedNumbers = [];
 
// for (let i = length; i >= 0; i--) {
//    reversedNumbers.unshift(numbers[i]);
// }

// console.log(numbers);
// console.log(reversedNumbers);


//qustion 8
 const numbers = [9,8,6,3,1,2];
 for (let i = 0; i < numbers.length-1; i++) {
    for (let j = 0; j < numbers.length - 1 - i; j++) {
           if(numbers[j]>numbers[j+1]){
            let temp = numbers[j];
            numbers[j] = numbers[j+1];
            numbers[j+1] = temp;
           }
    }
 } 
 console.log(numbers);