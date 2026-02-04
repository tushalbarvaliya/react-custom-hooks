const Comment = ({name,email,body}) => {
  return (
    <div className='w-fit px-4 py-2 my-2 mx-2  bg-amber-50 text-black'>
      <div className='flex justify-between mb-8'>
      <h1 className='mt-2 text-sm font-bold'>{name.slice(0,10)}</h1>
      <h3 className='italic  mt-2 text-sm'>{email}</h3>
      </div>
      <p className='mt-4 text-center'>{body}</p>
    </div>
  )
}

export default Comment