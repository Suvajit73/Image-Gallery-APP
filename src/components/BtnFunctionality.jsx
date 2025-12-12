import React from 'react'

const BtnFunctionality = ({ index, setIndex, setImgData }) => {
  return (
    <div>
      <div className='flex justify-center items-center pt-15 gap-5'>
        <button
          style={{ opacity: index == 1 ? 0.5 : 1 }}
          className='px-4 py-2 active:scale-96 cursor-pointer bg-cyan-400 text-black text-xl font-bold rounded-xl'
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1)
              setImgData([])
            }
          }}
        >
          Prev
        </button>

        <h3>Page {index}</h3>

        <button
          className='px-4 py-2 active:scale-96 cursor-pointer bg-cyan-400 text-black text-xl font-bold rounded-xl'
          onClick={() => {
            setIndex(index + 1)
            setImgData([])
          }}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default BtnFunctionality