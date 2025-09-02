import Employee from "./Employee"  
import Student from "./Student"  
import BlogPost from "./Blog"  
import Greeting from "./Greeting"
import Product from "./Product"
import UserCard from "./UserCard"
import Movie from "./Movie"
import ShoppingCart from "./ShoppingCart"
import Course from './Course'
import Weather from "./Weather"

function App() {
  let userDetails={
    "name" : "Rohit Mehta",
    "email" : "rohit.mehta@example.com",
    "role" : "Admin"
  }
  let productInfo = {
    "productName" : "Bluetooth Headphones",
    "price" : 2499,
    "inStock" : true
  }
  let greeting = {
    "name" : "Sneha"
  }
  let post ={
    "title": "Getting Started with React",
    "author": "Kunal Verma",
    "content": "React is a JavaScript library for building user interfaces."
  }
  let student = {
    "name": "Aditi Sharma",
    "rollNo": "STU102",
    "marks": 35
  }
  let employee = {
    "name": "Rajesh Kumar",
    "department": "Finance",
    "salary": 55000
  }
  let movie = {
    "title": "3 Idiots",
    "director": {
    "name": "Rajkumar Hirani",
    "age": 60
    }
  }
  let shoppingCart = {
    "item": "Laptop",
    "quantity": 2,
    "price": 45000
  }
  let course = {
    "courseName": "Full Stack Development",
    "modules": ["HTML", "CSS", "JavaScript", "React", "Node.js"]
  }
  let weather = {
    "city": "Delhi",
    "temperature": 28,
    "condition": "Sunny",
  }
  return (
    <>
      <UserCard userdata={userDetails}/>
      <Product {...productInfo}/>
      <Greeting greet={greeting}/>
      <BlogPost blog ={post} />
      <Student stud = {student}/>
      <Employee emp = {employee}/>
      <Movie movie = {movie}/>
      <ShoppingCart {...shoppingCart}/>
      <Course {...course}/>
      <Weather {...weather}/>
    </>
  )
}

export default App
