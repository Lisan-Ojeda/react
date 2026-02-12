import React from "react"
import Items from "./items"
const ItemList=({data}) => {

return(
  <div style={{display:'flex', justifyContent:"space-around", alignItems: "center", flexWrap: "wrap"}}>
    {data.map((producto)=> <Items key= {producto.id} producto={producto}/>)}
    </div>
)
}

export default ItemList