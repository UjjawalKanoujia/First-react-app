import React from 'react'
import "./Card.css"

const Card = (props) => {
  return (
    <div className="card">
    <img src="https://xclcamps.com/wp-content/uploads/coding-difference-1.jpg" alt="" width={333}/>
      <h1>{props.title}</h1>
      <p>{props.description}</p>

    </div>
  )
}

export default Card
