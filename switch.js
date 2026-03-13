// switch.js

function runSwitches() {
    const output = document.getElementById("output");
    output.innerHTML = ""; // Clear previous results

    // ----- A17: day to weekday/weekend -----
    let day = "Mon"; // example
    switch(day) {
        case "Mon":
        case "Tue":
        case "Wed":
        case "Thu":
        case "Fri":
            output.innerHTML += "A17: weekday<br>";
            break;
        case "Sat":
        case "Sun":
            output.innerHTML += "A17: weekend<br>";
            break;
        default:
            output.innerHTML += "A17: unknown day<br>";
    }

    // ----- A18: numeric month to season -----
    let month = 4; // example
    switch(month) {
        case 12:
        case 1:
        case 2:
            output.innerHTML += "A18: Winter<br>";
            break;
        case 3:
        case 4:
        case 5:
            output.innerHTML += "A18: Spring<br>";
            break;
        case 6:
        case 7:
        case 8:
            output.innerHTML += "A18: Summer<br>";
            break;
        case 9:
        case 10:
        case 11:
            output.innerHTML += "A18: Autumn<br>";
            break;
        default:
            output.innerHTML += "A18: Unknown month<br>";
    }

    // ----- A19: color prediction -----
    const color = "green";
    switch(color) {
        case "red":
            output.innerHTML += "A19: stop<br>";
            break;
        case "yellow":
            output.innerHTML += "A19: slow<br>";
            break;
        default:
            output.innerHTML += "A19: go<br>";
    }

    // ----- A20: command to function -----
    const command = "pause";
    function start() { output.innerHTML += "A20: start() called<br>"; }
    function stop() { output.innerHTML += "A20: stop() called<br>"; }
    function pause() { output.innerHTML += "A20: pause() called<br>"; }

    switch(command) {
        case "start":
            start();
            break;
        case "stop":
            stop();
            break;
        case "pause":
            pause();
            break;
        default:
            output.innerHTML += "A20: unknown command<br>";
    }
}