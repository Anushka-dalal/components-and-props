import React from 'react'

function Employee(props) {
  return (
    <>
      <h2>6. Employee Salary Component</h2>
      <p>Name = {props.emp.name}</p>
      <p>Department = {props.emp.department}</p>
      <p>Salary = &#8377; {55000}</p>
      <hr />
    </>
  )
}

export default Employee
