import React from 'react'

function blogPost(props) {
  return (
    <>
      <h2>4. Blog Post Component</h2>
      <p>Title = {props.blog.title}</p>
      <p>Author = {props.blog.author}</p>
      <p>Content = {props.blog.content}</p>
      <hr />
    </>
  )
}

export default blogPost
