function runArraysC6toC10() {
    const output = document.getElementById("output");
    output.innerHTML = ""; // Clear previous results

    // ----- C6: Add/Remove elements -----
    let nums = [5, 2, 9, 1];
    nums.push(10);         // Add 10 to end
    nums.shift();          // Remove first element
    output.innerHTML += "C6: " + JSON.stringify(nums) + ", length = " + nums.length + "<br>";

    // ----- C7: Sort letters alphabetically -----
    let letters = ["b","a","c"];
    letters.sort();
    output.innerHTML += "C7: " + JSON.stringify(letters) + "<br>";

    // ----- C8: Sort numbers numerically -----
    let scores = [40, 100, 1, 5, 25, 10];
    scores.sort((a,b) => a - b);
    output.innerHTML += "C8: " + JSON.stringify(scores) + "<br>";

    // ----- C9: Splice insert -----
    let colors = ["red","green"];
    colors.splice(1,0,"blue"); // insert "blue" at index 1
    output.innerHTML += "C9: " + JSON.stringify(colors) + "<br>";

    // ----- C10: Splice remove -----
    let cities = ["Cairo","Dubai","Amman","Doha","Riyadh"];
    cities.splice(1,2); // remove 2 items starting at index 1
    output.innerHTML += "C10: " + JSON.stringify(cities) + "<br>";
}