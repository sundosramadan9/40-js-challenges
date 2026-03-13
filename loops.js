// loops.js

function runLoops() {
    const output = document.getElementById("output");
    output.innerHTML = ""; // Clear previous results

    // ----- A9: sum 1..100 with for loop -----
    let sum = 0;
    for (let i = 1; i <= 100; i++) {
        sum += i;
    }
    output.innerHTML += "A9: Sum 1..100 = " + sum + "<br>";

    // ----- A10: print 5 down to 1 with while loop -----
    let num = 5;
    output.innerHTML += "A10: ";
    while (num >= 1) {
        output.innerHTML += num + " ";
        num--;
    }
    output.innerHTML += "<br>";

    // ----- A11: do...while simulation -----
    let count = 0;
    output.innerHTML += "A11: ";
    do {
        output.innerHTML += count + " ";
        count++;
    } while (count < 3);
    output.innerHTML += "<br>";

    // ----- A12: print first 10 multiples of 3 -----
    output.innerHTML += "A12: ";
    for (let i = 1; i <= 10; i++) {
        output.innerHTML += (i * 3) + " ";
    }
    output.innerHTML += "<br>";

    // ----- A13: fix infinite while loop -----
    let i = 0;
    output.innerHTML += "A13: ";
    while (i < 3) {
        output.innerHTML += i + " ";
        i++; // increment fixed to avoid infinite loop
    }
    output.innerHTML += "<br>";

    // ----- A14: factorial of n -----
    let n = 5; // example
    let factorial = 1;
    for (let i = 1; i <= n; i++) {
        factorial *= i;
    }
    output.innerHTML += "A14: " + n + "! = " + factorial + "<br>";

    // ----- A15: build string "#####" -----
    let str = "";
    for (let i = 0; i < 5; i++) {
        str += "#";
    }
    output.innerHTML += "A15: " + str + "<br>";

    // ----- A16: count numbers 1..50 divisible by 2 and 5 -----
    let countDiv = 0;
    for (let i = 1; i <= 50; i++) {
        if (i % 2 === 0 && i % 5 === 0) countDiv++;
    }
    output.innerHTML += "A16: Count divisible by 2 and 5 = " + countDiv + "<br>";
}