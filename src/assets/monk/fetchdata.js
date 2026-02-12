export default function fetchdata () {
  console.log("prosegure request...")

return new peomise( resolve => {
    const response = {status : "ok", timestamp: new date () }

    setTimeout(() => {
    console.log (" sending response... ") 
    resolve (response)}
    ,1000
    )
}

)
}