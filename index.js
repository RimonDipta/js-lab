// 1. Function to count vowels
function countVowels(str) {
  const vowels = "aeiouAEIOU";
  let count = 0;
  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

// 2. Function to sort numbers in ascending order
function sortNumbers(arr) {
  return arr.sort((a, b) => a - b);
}

// 3. Function to reverse a string
function reverseString(str) {
  return str.split("").reverse().join("");
}

// 4. Function to get last element of an array
function getLastElement(arr) {
  return arr[arr.length - 1];
}

// 5. Function to merge two arrays
function mergeArrays(arr1, arr2) {
  return [...arr1, ...arr2];
}

// 6. Function to check if string contains space
function hasSpace(str) {
  return str.includes(" ");
}

// 7. Function to check if string is empty
function isEmptyString(str) {
  return str.length === 0;
}

// 8. Function to remove negative numbers
function removeNegativeNumbers(arr) {
  return arr.filter(num => num >= 0);
}


// ------------------- TEST CASES -------------------
console.log(countVowels("Your Name")); // Output: 4
console.log(sortNumbers([4, 1, 8, 3])); // Output: [1, 3, 4, 8]
console.log(reverseString("hello")); // Output: "olleh"
console.log(getLastElement([10, 20, 30, 40])); // Output: 40
console.log(mergeArrays([1, 2], [3, 4])); // Output: [1, 2, 3, 4]
console.log(hasSpace("Ostad Limited")); // Output: true
console.log(isEmptyString("")); // Output: true
console.log(isEmptyString("Hello")); // Output: false
console.log(removeNegativeNumbers([-5, 2, -1, 6, 0])); // Output: [2, 6, 0]
