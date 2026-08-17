const readline = require("readline");

const input = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let marks = [];
let total = 0;

function getGrade(average) {
    if (average >= 90) return "A+";
    else if (average >= 80) return "A";
    else if (average >= 70) return "B";
    else if (average >= 60) return "C";
    else if (average >= 50) return "D";
    else return "F";
}

function calculateGrade() {
    let average = total / 5;
    let grade = getGrade(average);
    let status = marks.every(mark => mark >= 40) ? "Pass" : "Fail";

    console.log("\nStudent Grade Result");
    console.log("Total:", total);
    console.log("Average:", average.toFixed(2));
    console.log("Grade:", grade);
    console.log("Status:", status);

    input.close();
}

function getMarks(i) {
    if (i < 5) {
        input.question("Enter marks for Subject " + (i + 1) + ": ", mark => {
            marks[i] = Number(mark);
            total += marks[i];
            getMarks(i + 1);
        });
    } else {
        calculateGrade();
    }
}

getMarks(0);