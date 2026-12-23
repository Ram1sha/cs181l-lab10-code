let firstMarks = document.getElementById("firstMarks");
let secondMarks = document.getElementById("secondMarks");
let addButton = document.getElementById("addButton");
let total = document.getElementById("total");

addButton.addEventListener("click", function() {

    let num1 = Number(firstMarks.value);
    let num2 = Number(secondMarks.value);

    let sum = num1 + num2;

    total.textContent = "Total Marks: " + sum;

});