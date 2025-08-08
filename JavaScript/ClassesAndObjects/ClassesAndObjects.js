// const Student = {
//     fullName : "Muhammad Ammar",
//     marks : 91.4,
//     printMarks: function(){
//         console.log("Marks : " + this.marks)
//     }

// };

// object prototyping

// const employee = {
//     calTax(){
//         console.log("Tax Rate is 10%.")
//     }
// };

// const MuhammadAmmar = {
//     salary : 500000,
// };
// MuhammadAmmar.__proto__ = employee;


// class TyotaCar{
//     start(){
//         console.log("Start the car");
//     };
//     stop(){
//         console.log("Stop the car");
//     };
// };
// let fortuner = new TyotaCar();

/*



//------------------------------------------------------------------------------------------------------------//

class Student {
  // Constructor to initialize properties
  constructor(name, rollNo, marks) {
    this.name = name;
    this.rollNo = rollNo;
    this.marks = marks;
  }

  // Method to display info and grade
  displayInfo() {
    let grade;
    
    if (this.marks >= 90) {
      grade = "A";
    } else if (this.marks >= 70 && this.marks < 90) {
      grade = "B";
    } else {
      grade = "FAIL";
    }

    console.log(`${this.name}, roll no: ${this.rollNo}, got ${this.marks} marks and grade: ${grade}`);
  }
}

// Adding method to prototype
Student.prototype.isPass = function () {
  return this.marks >= 40;
};

// Creating objects
const student1 = new Student("Ammar", 101, 92);
const student2 = new Student("Ali", 102, 76);
const student3 = new Student("Zain", 103, 35);

// Testing methods
student1.displayInfo(); // Ammar, roll no: 101, got 92 marks and grade: A
console.log(student1.isPass()); // true

student2.displayInfo(); // Ali, roll no: 102, got 76 marks and grade: B
console.log(student2.isPass()); // true

student3.displayInfo(); // Zain, roll no: 103, got 35 marks and grade: FAIL
console.log(student3.isPass()); // false


*/
//------------------------------------------------------------------------------------------------------------//


// let animal = {
//   speak() {
//     console.log("Animal speaks");
//   }
// };

// let dog = {
//   bark() {
//     console.log("Woof!");
//   }
// };

// // Make dog inherit from animal
// dog.__proto__ = animal;

// dog.speak(); // Animal speaks ✅ (inherited from prototype)
// dog.bark();  // Woof! ✅ (own method)




//------------------------------------------------------------------------------------------------------------//
