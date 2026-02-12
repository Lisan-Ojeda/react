import {getProducts} from '../assets/monk/asyncMock'
import { useEffect, useState } from 'react'
import ItemList from './itemlist'

const Itemlistconteiner = (props) => {

  const [data, setData] = useState([])
  console.log('itemslistconteiner')






    useEffect(()=>{
      getProducts()
      .then ((res)=>setData(res))
      .catch((error)=> console.log(error))






    },[])

    console.log(data)
    return <>
    <div>
      <h1>{props.mensaje}</h1>
      <ItemList data={data}/>



    </div>
    
    </>
}

export default Itemlistconteiner