import React from 'react'

function Button(props) {
  const { text, func } = props
  return (
    <div className="w-full flex justify-center">
      <button onClick={func} className='px-8 my-5 py-4 rounded-md border-2 border-blue-400 blueshadow duration-200'>
        <p>{text}</p>
      </button>
    </div>
  )
}

export default Button
