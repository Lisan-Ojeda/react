import React from "react"
import { useEffect, useState } from "react"
import FetchList from "./FetchList"

const FetchApi=()=>{
    
    const [personajes, setPersonajes]= useState([])


    useEffect(()=>{
        fetch('https://rickandmortyapi.com/api/character')
        .then((res)=> res.json())
        .then((data)=>setPersonajes(data.results))
        .catch((error)=>console.log(error))

    },[])


    console.log(personajes)
   


    return(
        <div>
            <h1>fetchapi</h1>
            <FetchList personajes={personajes}/>
        </div>


    )
}

export default FetchApi