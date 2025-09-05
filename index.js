  // Циклдин турлору
  // 1.for
  // 2.for in
  // 3.for of
  // 4.while
  // 5.do while

//   let user = {name: "Esterbek", age: 17} 

//   for(let key in user) {
//     console.log(user[key]);
//   }


//   let result = [1,3,2,6,4,8,9,12,16,18]

//   for(let value of result) {
//     if(value === 8) break;
//     if(value === 8) continue;
//     console.log(value);
//   }


// let i = 5;

// while(i < 3) {
//     console.log("hello", i);
//     i++;
// }


// let y = 5;

// do{
//     console.log("Kalyi", y);
//     y++;
// } while (y < 3)


// let count = 0;
// do{
//     count++; 
//     console.log("hello", count);
//     count++; 
// } while(count < 4) 

// let box = document.querySelector("box")
// let age = prompt(("birinchi san"))
// let age1 = prompt(("ekinchi san"))
// if(confirm("ekinchi san")) {
// for(let i = 0; i < 1; i++) 
//     for(let i = 0; i < 9; i++) 
//   box.innerHTML += `*`
//     }




let birinchi = prompt("Биринчи сан:");
let ekinchi = prompt("Экинчи сан:");


for (let i = 1; i <= birinchi; i++) {
  for (let j = 1; j <= ekinchi; j++) {
    document.write(i + " * " + j + " = " + (i * j) + "<br>");
  }
  document.write("<hr>"); 
}










