// B6–B10: Default Parameters & More

function runFunctionsB6toB10() {
    const output = document.getElementById("output");
    output.innerHTML = ""; // Clear previous results

    // ----- B6: pow(base, exp = 2) -----
    function pow(base, exp = 2) {
        return base ** exp;
    }
    output.innerHTML += "B6: pow(5) = " + pow(5) + "<br>";
    output.innerHTML += "B6: pow(2,3) = " + pow(2,3) + "<br>";

    // ----- B7: formatName(first, last = "") -----
    function formatName(first, last = "") {
        return (first + " " + last).trim();
    }
    output.innerHTML += "B7: '" + formatName("John") + "'<br>";
    output.innerHTML += "B7: '" + formatName("John","Doe") + "'<br>";

    // ----- B8: safeDivide(a, b = 1) -----
    function safeDivide(a, b = 1) {
        return b === 0 ? "∞" : a / b;
    }
    output.innerHTML += "B8: safeDivide(10,2) = " + safeDivide(10,2) + "<br>";
    output.innerHTML += "B8: safeDivide(5,0) = " + safeDivide(5,0) + "<br>";

    // ----- B9: applyDiscount(price, percent = 10) -----
    function applyDiscount(price, percent = 10) {
        return price * (1 - percent/100);
    }
    output.innerHTML += "B9: applyDiscount(100) = " + applyDiscount(100) + "<br>";
    output.innerHTML += "B9: applyDiscount(200, 25) = " + applyDiscount(200,25) + "<br>";

    // ----- B10: repeatText(text, times = 1) -----
    function repeatText(text, times = 1) {
        let result = "";
        for (let i = 0; i < times; i++) {
            result += text;
        }
        return result;
    }
    output.innerHTML += "B10: repeatText('Hi',3) = '" + repeatText("Hi",3) + "'<br>";
}