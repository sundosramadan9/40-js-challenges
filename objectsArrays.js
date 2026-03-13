function runObjectsC1toC5() {
    const output = document.getElementById("output");
    output.innerHTML = ""; // Clear previous results

    // ----- C1: Create book object -----
    const book = { title: "JavaScript Basics", author: "Jane Doe", year: 2024 };
    output.innerHTML += "C1: book.title = " + book.title + "<br>";

    // ----- C2: Add pages, delete year -----
    book.pages = 350;
    output.innerHTML += "C2: After adding pages: " + JSON.stringify(book) + "<br>";
    delete book.year;
    output.innerHTML += "C2: After deleting year: " + JSON.stringify(book) + "<br>";

    // ----- C3: fullName(user) -----
    const user = { first: "Nader", last: "Hantash" };
    function fullName(user) {
        return user.first + " " + user.last;
    }
    output.innerHTML += "C3: fullName(user) = " + fullName(user) + "<br>";

    // ----- C4: Update person age -----
    const person = { name: "Lina", age: 25 };
    output.innerHTML += "C4: Before update: " + JSON.stringify(person) + "<br>";
    person.age = 26;
    output.innerHTML += "C4: After update: " + JSON.stringify(person) + "<br>";

    // ----- C5: Toggle theme -----
    const settings = { theme: "light", lang: "en" };
    output.innerHTML += "C5: Before toggle: " + JSON.stringify(settings) + "<br>";
    if (settings.theme === "light") settings.theme = "dark";
    output.innerHTML += "C5: After toggle: " + JSON.stringify(settings) + "<br>";
}