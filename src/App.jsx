import  { useEffect, useState } from 'react'
import axios from 'axios';

import Cards from './components/Cards';
import BtnFunctionality from './components/BtnFunctionality';

const App = () => {

  const [imgData, setImgData] = useState([])
  const [index, setIndex] = useState(1)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setImgData(response.data);
    // console.log(response.data);
  }

  useEffect(function () {
    getData()
  }, [index])

  let printImageData = <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
  <div className="w-12 h-12 border-4 border-gray-500 border-t-white rounded-full animate-spin mx-auto"></div>
  <h3 className="text-xl text-gray-300 mt-4 font-semibold tracking-wide animate-pulse">
    Loading Images...
  </h3>

</div>


  if (imgData.length > 0) {
    printImageData = imgData.map(function (e, idx) {

      return <div key={idx}>
        <Cards e={e} />
      </div>
    })
  }

  return (
    <div className='bg-black h-screen text-white p-4 overflow-auto'>

      <div className='flex h-[82%] flex-wrap gap-5 p-2'>
        {printImageData}
      </div>

      {/* next & prev button section........................................................................ */}
      <BtnFunctionality
        index={index}
        setIndex={setIndex}
        setImgData={setImgData}
      />
    </div>
  )
}

export default App