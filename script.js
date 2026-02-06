//Task 1
const user = {
  name: "Alex",
  address: {
    city: "Berlin"
  }
};
console.log("Task:1", "Name:", user.name);
console.log("Task:1", "City:", user.address?.city);
console.log("Task 1", "Phone:", user.phone ?? "Not provided");

//Task 2
const isLoggedIn = false;
let message = isLoggedIn ? "Welcome back!" : "Please log in";
console.log("Task 2", message);


//Task 3
const product = {
  name: "Notebook",
//   price: null,
//   price: undefined,
  price: 0,
};
let price = product.price ?? "Price not available";
console.log("Task 3", "Price:", price);


//Task 4
const hasMoney = true;
// const hasMoney = false;
const buyCoffee = new Promise((resolve, reject) => {
  if (hasMoney) {
    resolve( "Task 4: Coffee bought");
  } else {
    reject( "Task 4:  Not enough money");
  }
});

buyCoffee.then(message => {
    console.log(message); 
  })
  .catch(error => {
    console.log(error); 
  });




