// function addition(num1, num2) {
//     return num1 + num2;
// }

// console.log(3, 5);

// function hoursIntoSeconds(hour){
//     let minutes = hour * 60;
//     let seconds = minutes * 60;
//     return seconds;
// }
// console.log(hoursIntoSeconds);



// function calcPerimeter(legnth,width){
//     return 2 * legnth + 2 * width;
// }
// console.log(calcPerimeter(10, 20))



// function calcAreaOfTriangle(base, height){
//     return 0.5 * base * height
//  }
// console.log(calcAreaOfTriangle)

// function appendFrontend(string){
//     return string + 'Frontend'
// }

// console.log(appendFrontend(1))

// function isLoggedInAndSubscribedloggedIn (loggedIn, subscribed) {
//     if(loggedIn === 'LOGGED_IN' && subscribed === 'SUBSCRIBED'){
//         return true;
//     }
//         return false;
// }
// console.log('LOGGED_IN', 'SUBSCRIBED')


//***INTERMEDIATE QUESTIONS***


//TRUTHY OR FALSY

// function falsyOrTruthy( elem1,elem2){
//     return (!elem1) ? elem1 : elem2;
    
//     //LONG WAY
    
//     // if (!elem1){ 
//     //     return elem1;
//     // }
//     // else {
//     //     return elem2
//     // }
// }
// console.log (falsyOrTruthy(0, 5));

//LEGNTH OF ARRAY

// function arrLength(arr) {
//     //return arr.length;
//     return arr[arr.arrLength -1]//gives last element of array
// }
// console.log(arrLength (1,2,3,4));

//ARRAY SUM

// function artSum(arr){
//     let sum = 0
// for (let i = 0; i < arr.length; ++1){
// // This is how you look through every element in an array
//     sum = sum + arr[i];
// }
// return sum;
// }
// console.log(([2,2,2]));

// function progressiveSum(num) {
//     let sum = 0;
//     for (let i = 0; i <= num; ++i){
//         sum = sum + 1;
//     }
//     return sum 
// }

// console.log(progressiveSum(3));

//***CALCULATE TIME***

// function calcTime(seconds) {
//     let timerMinutes = Math.floor(seconds / 60);
//     let timeSeconds = seconds % 60;

//     if (timerMinutes.toString().length === 1){
//         timerMinutes = '0' + timerMinutes
//     }
//     return timerMinutes + ':' + timeSeconds;
// }
// console.log(calcTime(70))

//***REVERSE STRING***


// function reverseString(str){
//     let reverseString = ' ';
//     for (let i = 0; str.legnth -1; i >= 0; --1){
//         //reverseString = str[i] + reverseString;
//         reverseString = reverseString + str[i];
//     //return reverseString;
// }
// return reverseString;
// }
// console.log(reverseString ('abc'));

// IN ORDER TO CONVERT A STRING IN AN ARRAY ADD'ANY STRING'.SPLIT
// .REVERSE().JOIN TURNS BACK TO STRING

// function reverseString(str){
//     return str.split('').reverse().join('');
// }
// console.log(reverseString('Mike'));



// ***CONVERT TO ZEROS***
//***FOR LOOP***
// function convertToZero(arr) {
//     let newArr = [];
//     for (let i = 0; i < arr.legnth; ++1){
//         newArr[i] = 0
//     }
//     return newArr;
// }

// console.log(convertToZero(1,2,3,4,5,))

//***.FILL METHOD***
// function convertToZero(arr) {
//     return new Array(arr.length).fill(0);
// }
// console.log(convertToZeros([1,2,3,4,5,6,]))


//*** .MAP METHOD ***

// function convertToZeros(arr) {
//   return arr.map(ele => 0) //converts every element to whatever is on the RT side
// // in this case => is an invisable return, if you use {} you must return something
// }

// console.log(convertToZeros([1,2,3]));


//***REMOVE SOMETHING***
// function removeApples(arr){
// let noApples =[]
//    for (let i=0; i< arr.length; ++i){
//     if (arr[i] !== 'Apple'){
//         noApples.push(arr[i]);//adds elements to array
//     }
// }
// return noApples;
// }
// console.log(removeApples(['Banana', 'Orange', 'Apple']))



// function removeApples(arr){
//     return arr.filter(elem => elem !== 'Apple')//if you are using {} need a return
// }
// console.log(removeApples(['Banana', 'Orange', 'Apple']))


function convertToBoolean(arr){
return Array.map(elem => !!elem)
}
console.log(convertToBoolean(['', NaN, false, 0, 14]));