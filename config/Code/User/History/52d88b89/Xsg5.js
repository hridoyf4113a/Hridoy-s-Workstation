export const createNewNote = async (newMovie) => {     //creating new data
  const res = await fetch("http://localhost:4000/movie", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newMovie),
    cache: "no-store",
  });
  const movie = await res.json();
  return movie;
};


export const getMovies = async () => {     //reading all data
  const res = await fetch("http://localhost:4000/movies", {
    cache: "no-store",
  });
  const movies = res.json();
  return movies;
};

export const g

export const deleteMovie = async (movieId) => {      //deleting single data
  const objMovieId = {
    id: movieId,
  };
  const res = await fetch("http://localhost:4000/movie/delete", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(objMovieId),
  });
  const data = await res.json();
  return data;
};
