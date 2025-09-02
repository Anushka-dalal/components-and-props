import React from 'react'

function Student(s) {
  return (
    <>
      <h2>5. Student Marks Component</h2>
      <p>Name = {s.stud.name}</p>
      <p>Roll no. = {s.stud.rollNo}</p>
      <p>marks = {s.stud.marks}</p>
      <p>{s.stud.name}'s Result is {s.stud.marks >= 40 ? "Pass" : "Fail"}.</p>
      <hr />
    </>
  )
}

export default Student
