import React from 'react'

const Card = ({subject,teacher}) => {
  return (
    <>
    <div className='gird grid-cols-3'>
     <div className='border-2 border-violet-400 m-1 rounded-xl p-3.5'>
        <h1 className="text-2xl frot-bold w-auto">SUBJECT: {subject}</h1>
        <p className="frot-bold w-auto text-gray-600">TEACHER NAME: {teacher}</p>

     </div>
     </div>
      
    </>
    
  )
}

export default Card
