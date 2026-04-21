// Task 1: Create the profile

let profile = ["Amber", 29, true, "PA", ["gaming", "programming"]];

// Task 2: Access and log profile details

// The user's name
console.log(profile[0]);

// The second hobby from the hobbies array
console.log(profile[4][1]);

// Task 3: Modify the profile 

// Update the users age to new value
profile[1] = 30;

// Add a new hobby to the hobbies array
profile[4].push('music');

// Task 4: Display the updated profile
console.log(profile);