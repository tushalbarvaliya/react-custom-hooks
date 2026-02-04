import React from 'react'

const Comment = ({name,email,body}) => {
  return (
    <div className='w-fit px-4 py-2 my-2 mx-2  bg-amber-50 text-black'>
      <h1 className='font-bold mt-2'>Name : {name}</h1>
      <h3 className='italic font-semibold mt-2'>Email : {email}</h3>
      <p className='mt-4 text-center'>{body}</p>
    </div>
  )
}

export default Comment