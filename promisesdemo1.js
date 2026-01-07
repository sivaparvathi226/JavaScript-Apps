const bubbleScore = new Promise ((resolve,reject) => {
    let Num = Math.floor(Math.random() * 10) ;
    console.log(Num);
     if (Num >= 5) {
        resolve("High score");
    }
    else {
        reject("Low score");
    }
});
bubbleScore.then((result) => {
    console.log(result);
}).catch((result) => {
    console.log(result);
})