const getMovie = async (newMovie)=>{
    const res = await fetch("http://localhost:4000/movie", {
        method : "POST",
        headers : {
        "Content-Type": "application/json",
        },
        body : JSON.stringify(newMovie);
    })
}