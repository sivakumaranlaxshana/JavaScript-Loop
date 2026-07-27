// Create a for loop to print “Hi John” 5 times in the console.

for (let i = 1; i <= 5; i++) {
    console.log("Hi John");
}



// Use While loop to print 0-10 in the console.

let i = 0;

while (i <= 10) {
    console.log(i);
    i++;
}



// Find the Square Number from 1-10 

for (let b = 1; b <= 10; b++) {
    console.log(b * b);
}


// Use for loop to iterate from 0 to 100 and print only even numbers

for (let c = 2; c <= 100; c=c+2) {
        console.log(c);
    }

// Use a loop to iterate from 0 to 100 and print the sum of all numbers

let sum = 0;

for (let l = 0; l <= 100; l++) {
    sum += l;
}

console.log("The sum of all numbers is", sum);


// Find Odd number between two numbers m,n 

let m = 10;
let n = 30;

for (let e = m; e <= n; e++) {

    if (e % 2 !== 0) {
        console.log(e);
    }

}

// Define the Array fruit and add your four favourite fruits and print its value only 

let fruits = ["Apple", "Mango", "Orange", "Banana"];

for (let fruit of fruits) {
    console.log(fruit);
}


// Define the string “learn JavaScript” and separate every letter using comma (,)

let text = "learn JavaScript";

for (let f= 0; f< text.length; f++) {
    console.log(text[f]);
}

// Write a loop that makes seven calls to console.log to output the following triangle:

let pattern = "";

for (let h = 1; h<= 6; h++) {

    pattern += "#";

    console.log(pattern);

}


// Iterate through all numbers from 1 to 45. Print the following:
// For multiples of 3, print "Puppy.”
// For multiples of 5, print "Pet.”
// For multiples of 3 and 5, print "PuppyPet.”

for (let g = 1; g <= 45; g++) {

    if (g % 3 === 0 && g % 5 === 0) {
        console.log("PuppyPet");
    }

    else if (g % 3 === 0) {
        console.log("Puppy");
    }

    else if (g % 5 === 0) {
        console.log("Pet");
    }

    else {
        console.log(g);
    }

}


