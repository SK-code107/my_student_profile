
// Student Details

let studentName = "Saniya Kaintura";

let subject1 = 85;
let subject2 = 78;
let subject3 = 90;

// Calculate Total and Percentage

let total = subject1 + subject2 + subject3;

let percentage = total / 3;

// Display Student Details

console.log("Student Name: " + studentName);

console.log("Subject 1 Marks: " + subject1);
console.log("Subject 2 Marks: " + subject2);
console.log("Subject 3 Marks: " + subject3);

console.log("Total Marks: " + total);

console.log("Percentage: " + percentage + "%");

// Calculate Grade

if (percentage >= 75) {
    console.log("Grade: A");
}
else if (percentage >= 60) {
    console.log("Grade: B");
}
else if (percentage >= 40) {
    console.log("Grade: C");
}
else {
    console.log("Grade: Fail");
}

// Scholarship Eligibility

if (percentage > 80 &&
    subject1 > 60 &&
    subject2 > 60 &&
    subject3 > 60) {

    console.log("Eligible for scholarship");
}
else {
    console.log("Not Eligible for scholarship");
}

// Print Even Numbers from 1 to 20

let sum = 0;

console.log("Even Numbers from 1 to 20:");

for (let i = 1; i <= 20; i++) {

    if (i % 2 == 0) {

        console.log(i);

        sum = sum + i;
    }
}

console.log("Sum of Even Numbers: " + sum);
