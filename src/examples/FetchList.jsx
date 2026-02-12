import React from "react"
import { useEffect, useState } from "react"
import FetchItem from "./FetchItem"
const FetchList =({personajes})=>{

    return(
        <div>{personajes.map((pj)=><FetchItem key={pj.id} pj={pj}/>)}</div>
    )
}

export default FetchList