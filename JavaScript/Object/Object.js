// function Movie(title,director ,year){
// this.title = title;
// this.director = director;
// this.year = year;
// this.getDetails =function(){
//  return `Movie ${title}, directed by ${director}, was released in ${year}.` ; 
// }
// }

// let Movie1 = new Movie("The Hunger Games: Catching Fire","Suzanne Collins",2013);

// document.getElementById("demo").innerText = Movie1.getDetails();
//Creating an Object 
const game = {
 title  : "pubG",
 Character: "Sara",
 category: "Simulation",
}

for(val in game){
    console.log( val , " : " ,  game[val]);
}