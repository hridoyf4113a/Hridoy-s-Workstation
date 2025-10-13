const getMovie = async ()=>{
    const res = await fetch("http://localhost:4000/movie", {
        method : "POST",
        "Content-Type": "application/json",
        headers : {
            
        }
    })
}