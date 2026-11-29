//task 1
let count = 0;

let display = document.querySelector("#display");
let increaseBtn = document.querySelector("#increaseBtn");
let decreaseBtn = document.querySelector("#decreaseBtn");
let resetBtn = document.querySelector("#resetBtn");

let id;

function increase() {
        count++;
        display.innerText = count;
}
increaseBtn.addEventListener("click",increase)

function decrease() {
        count--;
        display.innerText = count;
}
decreaseBtn.addEventListener("click",decrease)

function reset() {
    clearInterval(id);
    count = 0;
    display.innerText = count;
}

resetBtn.addEventListener("click", reset);

//Task 2


//part 1


fetch("data.json")
.then(response => response.json())
.then(data => console.log(data[0].age));

//part 2


fetch('https://jsonplaceholder.typicode.com/posts/')
  .then(response => response.json())
  .then(json => console.log(json[3]))
