//==============CALLBACK Function=========================================

// function greetUser(name,callBack1){
//   console.log(`Aoa...! this is ${name}`);
//   callBack1();
// }

// function askQuestion(){
//     console.log("How are you today?");
// }

// greetUser("Ammar",askQuestion);
//==============CALLBACK HELL===========================================================

// function doStep(msg,callBack){
// setTimeout(()=>{
//     console.log(msg);
//     callBack();
// },2000);
// };

//    doStep("start",()=>{
//     doStep('loading',()=>{
//         doStep("Processing",()=>{
//             doStep("Finished",()=>{});
//         });
//     });
// });
//===================PROMISE========================================================================

// function getData(id){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//           resolve("Data received for ID: " + id);
//         },2000);
//     });
// };
// getData(1).then((result)=>{
//     console.log(result);
// });

//===================PROMISE PRACTICE================================================================================
// function checkEvenNum(num1){
// return new Promise((resolve,reject)=>{
//     setTimeout(()=>{
// if(num1%2==0){
//         resolve(`${num1} is an even Number.`);
//     }else{
//         reject(`${num1} is not an Even Number.`);
//     };
//     },4000);
// });
// };
// checkEvenNum(12).then((result)=>{
//     console.log(result);
// });
// checkEvenNum(13).then((result)=>{
//     console.log(result);
// });
// checkEvenNum(3).catch((result)=>{
//     console.log(result);
// });

//====================PROMISE CHAINING=========================================================================

// function getStep(stepNum){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             if(stepNum===3){
//                 reject(`Error in step :${stepNum}`);
//             }else{
//                 resolve(`step ${stepNum} completed.`);
//             }
//         },1000);
//     });
// };

// getStep(1)
// .then((res1)=>{
//     console.log(res1);
//     return getStep(2)
// })
// .then((res2)=>{
//     console.log(res2);
//     return getStep(3)
// })
// .then((res3)=>{
//     console.log(res3);
//     return getStep(4)
// })
// .then((res4)=>{
//     console.log(res4);
//     return getStep(5)
// })
// .catch((error)=>{
//     console.log(error);
// })
//=================ASYNC AWAIT======================================================================
function getStep(stepNum){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(stepNum === 3){
                reject(`Error in step: ${stepNum}`);
            } else {
                resolve(`Step ${stepNum} completed.`);
            }
        }, 1000);
    });
}
(
async function runSteps() {
    try {
        console.log(await getStep(1));
        console.log(await getStep(2));
        console.log(await getStep(3)); // This will throw error
        console.log(await getStep(4)); // These will not run
        console.log(await getStep(5));
        console.log(await getStep(6));
        console.log(await getStep(7));
    } catch (error) {
        console.log(error);
    }
}
)();
 // 👈 Don't forget to call the function
