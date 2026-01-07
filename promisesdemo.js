//promises demo
const movieRating = new Promise((resolve,reject) => {
    let rating = 3;
    if (rating > 4) {
        resolve("good movie");
    }
    else {
        reject("waste of time");
    }
});
//to call or execute promise we use then,catch
movieRating.then((result) => {
    console.log(result);
}).catch((result) => {
    console.log(result);
})

