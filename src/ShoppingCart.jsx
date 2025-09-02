import React from 'react'

function ShoppingCart({ item, quantity, price}) {
  return (
    <>
      <h2>8. Shopping Cart Item Component</h2>
      <p>Name = {item}</p>
      <p>Quantity = {quantity}</p>
      <p>Price = &#8377; {price}</p>
      <p>Total Price = &#8377; {quantity * price}</p>
      <hr />
    </>
  )
}

export default ShoppingCart
