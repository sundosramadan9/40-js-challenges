function runFunctionsB1toB5() {
    const output = document.getElementById("output");
    output.innerHTML = ""; // Clear previous results

    // ----- B1: Function Declaration -----
    function add(a, b) {
        return a + b;
    }
    output.innerHTML += "B1: add(5,3) = " + add(5,3) + "<br>";

    // ----- B2: Function Expression -----
    const greet = function(name) {
        return "Hello, " + name;
    };
    output.innerHTML += "B2: " + greet("Alice") + "<br>";

    // ----- B3: Anonymous Function with setTimeout -----
    output.innerHTML += "B3: (waiting 500ms...)<br>";
    setTimeout(function() {
        output.innerHTML += "done<br>";
    }, 500);

    // ----- B4: Compare Hoisting -----
    // Function Declaration can be called before definition
    output.innerHTML += "B4: declared() before declaration: " + declared() + "<br>";
    // Function Expression cannot be called before assignment, will throw error if uncommented
    // output.innerHTML += "expressed() before assignment: " + expressed() + "<br>"; 

    function declared() {
        return "A";
    }
    const expressed = function() {
        return "B";
    };
    output.innerHTML += "B4: expressed() after assignment: " + expressed() + "<br>";

    // ----- B5: isEven(n) function -----
    function isEven(n) {
        return n % 2 === 0;
    }
    let number = 7;
    output.innerHTML += "B5: " + number + " is " + (isEven(number) ? "even" : "odd") + "<br>";
}