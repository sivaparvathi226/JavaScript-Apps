 //promises chaining
 const bookTicket = () => {
    return new Promise((resolve, reject) => {
        resolve( "  ticket booked,") 
    });
};

const getpopcorn = (msg) => {
    return new Promise((resolve, reject) => {
        resolve(msg +" popcorn obtained,") 
    });
};

const getcoke = (msg) => {
    return new Promise((resolve, reject) => {
        resolve(msg+ " coke obtained,") 
    });
};
//to execute
bookTicket().then((result) => {
    return getpopcorn(result); 
}).then((result) => {
    return getcoke(result); 
}).then((result) => {
    console.log("wanna go to movie??"  +result); 
});