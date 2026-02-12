import react, { useState } from 'react';
import fetchdata from '../assets/mock/fetchdata';
function   Loading () {
    const data = {status : 'loading'};

    fetchdata ((res)=> console.log ('res', res));

    return (
        <div>
            Status: {data.status} 
        </div>
    );

}
export default Loading;