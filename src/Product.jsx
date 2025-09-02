import React from 'react'

function Product({ productName, price, inStock }) {
  return (
    <div>
      <h2>2. Product Info</h2>
      <p>Name = {productName}</p>
      <p>Price = &#8377; {price}</p>
      <p>inStock = {inStock ? "is in Stock" : "not in Stock"}</p>
      <hr />

    </div>
  )
}

export default Product
