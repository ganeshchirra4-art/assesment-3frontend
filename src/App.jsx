import React, { useEffect, useState } from 'react'
import Card from './component/card'

const App = () => {
  const datas = [
    {faculty:"aditya", sub:"front end"},
    {faculty:"Bhanu", sub:"C++"},
  ]

  const [data,setData] = useState([])

  const getData = async () => {
    try{
    let a = await fetch("https://dummyjson.com/carts");
    let b = await a.json();
    console.log(b.carts);
    setData(b.carts);
  } catch (error){
      console.log(error);
    }
  }

  useEffect(() =>{
    getData();
  },[]);

  return (
    <div className='p-5'>
      <div className='w-full'>
        <h1>Props : </h1>
      {datas.map((items,index) => (
        <Card key="index"
        teacher={items.faculty}
        subject={items.sub}/>
      ))}
      </div>

      <div className='p-5'>
        <h1>UseEffect & useState : </h1>
        {data.map((each) =>(
          <div key={each.id} className='border-2 rounded-lg my-3.5'>
            <p className='text-gray-400 px-3'>CART ID: {each.id}</p>
            {each.products.map((items,index) =>(
              <div key={index} className='border-t-2 p-2'>
                <p className='text-gray-400'>PRODUCT ID: {items.id}</p>
                <h1 className='text-2xl font-semibold'>{items.title}</h1>
                <p className='text-lg text-gray-700'>$ {items.price}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
      
    </div>
  )
}

export default App
