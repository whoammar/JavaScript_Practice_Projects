// console.log("one");
// console.log("two");
// setTimeout(()=>{console.log("Aslam U Alikum");}, 5000);
// console.log("one");
// console.log("two");

// function sum(a,b){
//     console.log(a+b);
// };

// function calculate(a,b,sumCallBack){
// sumCallBack(a,b);
// };

// calculate(12,8,sum);

// function getData(dataId,getNextData){
//   setTimeout(()=>{
//     console.log("data",dataId);
//     getNextData();
//   },4000);
// };

// getData(1,()=>{
//     getData(2,32);
// });
// getData(11,()=>{
//     getData(22);
// });
// getData(111,()=>{
//     getData(222);
// });
//-----------------------------------------------------------------------------------------------------------
// function doStep(stepText,callBack){
//     console.log(stepText);
// setTimeout(()=>{
// callBack();
// },2000);
// };
// doStep("Step 1: Preparing",()=>{
//     doStep("Step 2: Loading",()=>{
//         doStep("Step 3: Processing",()=>{
//             doStep("Step 4: Done",()=>{
//                         console.log("bye,bye.forever");
//             });
//         });
//     });
// });

//---------------------------------------------------------------------------------------------------------------


// let promise = new Promise((resolve,reject)=>{
//     console.log("I am a promise.");
//     reject("Some Error");
// });

// function displayer(something){
// document.getElementById("demo").innerText = something;
// };

// function calculator(a,b,callback){
//   let sum = a+b;
//   callback(sum);
// }
// calculator(12,8,displayer);

// function getData(dataId,getNextData){

//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataId);
//             resolve("success");
//             if(getNextData){
//                 getNextData();
//             }
//         },9000);
//     });
// }

// getData(123); 


// function asyncFunc(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("some details");
//             resolve("success");
//         },4000);
//     })
// };
// let p1 = asyncFunc(); 
// p1.then((res)=>{
//     console.log(res);
// })




///////////////////=============================
/*
function getData(dataId){
    return new Promise((resolve,reject)=>{
      setTimeout(()=>{
        console.log("data1",dataId);
        resolve("success");
      },4000);
    });
};

//========================================================================
//Promise Chaining 
getData(1).then((res)=>{
    return getData(2);
}).then((res)=>{
console.log(res);
});
//=============================


*/

//simple async function 

//   async function printHello(){
//     console.log("hello");
// }
//this will return a promise 

//await keyword
function getData(dataId){
return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("data",dataId);
        resolve("success");
    },1000);
});
};
async function getAllData() {
    await getData(1);
    await getData(2);
    await getData(3);
    await getData(4);
    await getData(5);
    await getData(6);
    await getData(7);
}
getAllData();