import React from 'react'

function UserCard(props) {
  return (
    <>
      <h2>1. User Profile Card</h2>
      <p> Name = {props.userdata.name}</p>
      <p> Email = {props.userdata.email}</p>
      <p> Role = {props.userdata.role}</p>
      <hr />


    </>
  )
}

export default UserCard
