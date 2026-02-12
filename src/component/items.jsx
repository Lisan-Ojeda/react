import React from "react"
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
const Items = ({producto}) => {
   
return(
       <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={producto.img} />
      <Card.Body>
        <Card.Title>{producto.name}</Card.Title>
        <Card.Text>
         Marca: {producto.marca} <br/>
         precio: ${producto.price},00
        </Card.Text>
        <Button variant="dark">ver más</Button>
      </Card.Body>
    </Card>
)
}
export default Items