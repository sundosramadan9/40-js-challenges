// conditionals.js
function runConditionals() {
    const output = document.getElementById("output");
    output.innerHTML = ""; // تنظيف النتائج

    // ----- A1 -----
    let age = 15;
    let status;
    if (age < 13) status = "child";
    else if (age <= 17) status = "teen";
    else status = "adult";
    output.innerHTML += "A1: " + status + "<br>";

    // ----- A2 -----
    let x = 0;
    output.innerHTML += "A2: " + (x ? "truthy" : "falsy") + "<br>";

    // ----- A3 -----
    let num = -5;
    if (num > 0) output.innerHTML += "A3: positive<br>";
    else if (num < 0) output.innerHTML += "A3: negative<br>";
    else output.innerHTML += "A3: zero<br>";

    // ----- A4 -----
    let a = "10";
    let b = 10;
    output.innerHTML += "A4: a == b: " + (a == b) + "<br>";
    output.innerHTML += "A4: a === b: " + (a === b) + "<br>";

    // ----- A5 -----
    let score = 85;
    if (score >= 90) output.innerHTML += "A5: A<br>";
    else if (score >= 80) output.innerHTML += "A5: B<br>";
    else if (score >= 70) output.innerHTML += "A5: C<br>";
    else if (score >= 60) output.innerHTML += "A5: D<br>";
    else output.innerHTML += "A5: F<br>";

    // ----- A6 -----
    let temp = 30;
    if (temp > 30) output.innerHTML += "A6: hot<br>";
    else if (temp >= 20) output.innerHTML += "A6: warm<br>";
    else output.innerHTML += "A6: cold<br>";

    // ----- A7 -----
    let n = 7;
    output.innerHTML += "A7: " + (n % 2 === 0 ? "even" : "odd") + "<br>";

    // ----- A8 -----
    const user = { role: "editor", active: true };
    if ((user.role === "admin" || user.role === "editor") && user.active) {
        output.innerHTML += "A8: can-edit<br>";
    }
}