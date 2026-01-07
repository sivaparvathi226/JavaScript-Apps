//"BIND" method
const movieInfo = {
    hero_name : "vijay",
    villan_name : "devshetty",
    movie_details : function() {
        return this.hero_name + " " + this.villan_name;
    }
}
const bahubali = {
    hero_name : "prabhas",
    villan_name : "rana"
}
const movierresult = movieInfo.movie_details.bind(bahubali);
console.log(movierresult());

//we have already values but we have to rewrite the values with others
//in such situation we use "bind" method