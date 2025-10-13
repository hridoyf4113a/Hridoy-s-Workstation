import React from 'react'

export default function Movie({params}) {
  const {movieId} = params;
  console.log(movieId);
  return (
    <div>{movieId}</div>
  )
}
