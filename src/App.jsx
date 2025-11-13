import React, { useState } from 'react'
import axios from 'axios'

const App = () => {

  const [userData, setUserData] = useState([])

  const getData= async()=>{
    const response=await axios.get("https://picsum.photos/v2/list?page=2&limit=10")
    setUserData(response.data)
    
    

    

  }

  let Printuserdata="No user available"
  if(userData.length>0){
    Printuserdata=userData.map(function(elem){

      return <a href={elem.url} target='_blank'><div>
        <div className='h-55 w-65 bg-white rounded-2xl overflow-hidden'>
        <img className='h-full w-full object-cover ' src={elem.download_url} alt="" />
      </div>
      <h2>{elem.author}</h2>
      </div></a>
    })
  }
  return (
    <div >
      <div className='h-screen  text-white bg-black  overflow-auto'>
      <div>

        <button onClick={getData} className='px-4.5 py-3 m-7 active:scale-95 cursor-pointer text-3xl  rounded-lg bg-green-700'>Get data</button>
      </div>

      <div className='flex flex-wrap gap-5 pl-18'>
        {Printuserdata}
      </div>
      
    </div>
    </div>
  )
}

export default App
