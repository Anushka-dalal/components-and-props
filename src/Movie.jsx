import React from 'react'

function Movie(props) {
  return (
    <>
      <h2>7. Movie Component with Nested Props</h2>
      <p>Movie title = {props.movie.title}</p>
      <p>Director Name = {props.movie.director.name}</p>
      <p>Director's Age = {props.movie.director.age}</p>
      <hr />
    </>
  )
}

export default Movie
