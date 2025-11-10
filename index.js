// 1-masala
// let arr = [3, 7, 3, 2, 3, 7, 7, 8, 7];

// function mostFrequent(arr) {
//   let count = {};
//   let maxCount = 0;
//   let mostElement = null;

//   for (let num of arr) {
//     count[num] = (count[num] || 0) + 1;
//     if (count[num] > maxCount) {
//       maxCount = count[num];
//       mostElement = num;
//     }
//   }
//   return { element: mostElement, count: maxCount };
// }

// console.log(mostFrequent(arr)); 

// 2-masala
// function countEvens(arr) {
//   return arr.filter(num => num % 2 === 0).length;
// }

// console.log(countEvens([2, 1, 2, 3, 4])); 

// 3-masala
// function uniqueElements(arr) {
//   return arr.filter(num => arr.indexOf(num) === arr.lastIndexOf(num));
// }

// console.log(uniqueElements([1, 2, 2, 3, 4, 4, 5]));

// 4-masala
// function reverseWords(str) {
//   return str.split(' ').reverse().join(' ');
// }

// console.log(reverseWords("Men JavaScript organmoqdaman"));

// 5-masala
// function isOnlyDigits(str) {
//   return /^\d+$/.test(str);
// }

// console.log(isOnlyDigits("12345")); 
// console.log(isOnlyDigits("12a35")); 

// 6-masala
// function filterWords(arr) {
//   return arr.filter(word => (word.match(/e/g) || []).length >= 2);
// }

// console.log(filterWords(["elephant", "apple", "tree", "cheese", "banana"]));

// 7-masala
// function alphabetWords(arr) {
//   return arr.filter(word => {
//     let sorted = word.split('').slice().sort().join('');
//     return word === sorted;
//   });
// }

// console.log(alphabetWords(["abs", "dog", "xyz", "apple"]));

// 8-masala
// function toArray(num) {
//   return String(num).split('').map(Number);
// }

// function toNumber(arr) {
//   return Number(arr.join(''));
// }

// console.log(toArray(235));
// console.log(toArray(0));   
// console.log(toNumber([2, 3, 5]));
// console.log(toNumber([0]));

// 9-masala
// function measureDepth(arr) {
//   let depth = 0;
//   while (Array.isArray(arr)) {
//     depth++;
//     arr = arr[0];
//   }
//   return depth;
// }

// console.log(measureDepth([]));                   
// console.log(measureDepth([[]]));                  
// console.log(measureDepth([[[]]]));                
// console.log(measureDepth([[[[[[[[[[[]]]]]]]]]]]));

// 10-masala
// function sumDigits(num) {
//   return String(num)
//     .split('')
//     .map(Number)
//     .reduce((a, b) => a + b, 0);
// }

// console.log(sumDigits(4567)); 





