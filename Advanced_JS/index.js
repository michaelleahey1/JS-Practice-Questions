/* STAR RATINGS */

// function showRating(rating){
//     let ratings = "";
//     for (let i = 0; i < Math.floor(rating); ++i){
//     if(i !== Math.floor(rating) -1) {
//         ratings += "*"
//     }
//         else {
//             ratings += "* "
//         }
//         if (!Number.isInteger(rating)){
//             ratings += " ."
//         }
//     }
//     return ratings;
// }
// console.log(showRating(showRating(4)))



/* SORT LOWEST TO HIGHEST */

// function sortLowToHigh(numbers){
//     return numbers.sort((a, b) => {
//         return a - b});
// }
// console.log(sortLowToHigh)([1, 2, 5, 0, 10, 500, 4, 44])


/* APIs */

// async function postByUser(userID) {
//     // whenever you use await you MUST use async
//     const promise = await fetch("https://jsonplaceholder.typecode.com/posts")
//     console.log(await promise.json());

//     console.log(result)

//     const posts = result.filter(element => element.userId === userId)
//     console.log(posts)
// }
// postByUser(4);



async function postByUser(userID) {
    // whenever you use await you MUST use async
    const promise = await fetch("https://jsonplaceholder.typecode.com/todos")
    console.log(await promise.json());

    const incompleteTasks = Result.filter(elem => !elem.completed).slice(0, 6);
    console.log(incompleteTasks); 
}
firstSixIncomplete(6);
