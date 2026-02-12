import React from "react"
import { useEffect } from "react"
const FentchCountri=()=>{


useEffect(()=>{

fetch('https://restcountries.com/v3.1/name/argentina')
.then((response)=>response.json())
.then((data)=>console.log(data[0].flag))

},[])
return(

<div>FentchCountry</div>

)



}

export default FentchCountri