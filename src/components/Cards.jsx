import React from 'react'

const Cards = (props) => {
  return (
    <div>
      <a href={props.e.download_url} target='_blank'>
        <div className='h-70 w-77 rounded-xl overflow-hidden'>
          <img className='h-full w-full object-cover' src={props.e.download_url} loading='lazy' alt="" />
        </div>
        <h2 className="text-lg font-semibold text-center text-gray-200">
          Clicked by <span className="text-cyan-400">{props.e.author}</span>
        </h2>

      </a>
    </div>
  )
}

export default Cards