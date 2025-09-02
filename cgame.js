var nsq = 6;
var arr = [];
var picked;

var targetcolour = document.getElementById("targetcolour");
var squares = document.getElementsByClassName("square");
var head = document.querySelector("h1");
var reset = document.getElementById("newcolour");
var msg = document.getElementById("message");

init();

function init() {
    arr = generateRandomColor(nsq);
    picked = arr[randomPickedColorIndex()];
    targetcolour.textContent = picked;

    for (var i = 0; i < squares.length; i++) {
        // assign random colors to squares
        squares[i].style.backgroundColor = arr[i];

        // add event listener to each square
        squares[i].addEventListener("click", function () {
            var clickedColor = this.style.backgroundColor;

            if (picked === clickedColor) {
                msg.textContent = "Correct";
                msg.style.color = "green";
                changeColor(clickedColor);
                reset.textContent = "Play Again";
            } else {
                msg.textContent = "Try Again";
                msg.style.color = "red";
                this.style.backgroundColor = "black";
            }
        });
    }
}

// reset button listener
reset.addEventListener("click", resetIn);

// pick random color index
function randomPickedColorIndex() {
    return Math.floor(Math.random() * arr.length);
}

// generate array of random colors
function generateRandomColor(limit) {
    var color = [];
    for (var i = 0; i < limit; i++) {
        color.push(rgbGenerator());
    }
    return color;
}

// generate a single random rgb color
function rgbGenerator() {
    var r = Math.floor(Math.random() * 256);
    var g = Math.floor(Math.random() * 256);
    var b = Math.floor(Math.random() * 256);
    return "rgb(" + r + ", " + g + ", " + b + ")";
}

// change all squares + header to correct color
function changeColor(color) {
    for (var i = 0; i < squares.length; i++) {
        squares[i].style.backgroundColor = color;
    }
    head.style.backgroundColor = color;
}

// reset the game
function resetIn() {
    arr = generateRandomColor(nsq);
    picked = arr[randomPickedColorIndex()];
    targetcolour.textContent = picked;
    msg.textContent = "";
    head.style.backgroundColor = "steelblue";
    reset.textContent = "New Colours";

    for (var i = 0; i < squares.length; i++) {
        squares[i].style.backgroundColor = arr[i];
    }
}







