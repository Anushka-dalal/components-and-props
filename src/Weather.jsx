import React from 'react'

function Weather({city, temperature, condition}) {
  return (
    <>
      <h2>10. Weather Report Component</h2>
      <p>City = {city}</p>
      <p>Temperature = {temperature}&deg;C</p>
      <p>Condition = {condition}</p>
      <p>In Farenheit = {(temperature * 9/5) + 32}&#8457;</p>
      <hr />
    </>
  )
}

export default Weather
