//async await logic ES-7
const movieresult = () => {
return new Promise((resolve,reject) => {
    let rating = 3;
    if (rating > 4) {
        resolve("good movie");
    } else {
        reject("waste of time");
    }
});
};

// to call promise with async await 
const result = async() => {
    try {
        const res = await movieresult();
        console.log(res);
    } catch (error) {
    console.log(error);
    }
};
result();
