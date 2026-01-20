import { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)
    setUserData(response.data)
    console.log(userData)
  }

  useEffect(function(){
    getData()
  },[index])

  let printUserData = <h3 className='text-gray-400 text-3xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 '>loading...</h3>

  if (userData.length>0) {
    printUserData = userData.map(function(elem, idx){
      return <div key={idx} >
          <a href={elem.url} target='_blank'>
            <div className='h-40 w-50 overflow-hidden  rounded-xl object-cover bg-white'>
              <img className='h-full w-full'
              src={elem.download_url} alt={elem.author} />
            </div>
          </a>
      <h2 className='font-bold text-lg'>{elem.author}</h2>
      </div>
    })
  }


  return (
    <div className='bg-black h-screen overflow-auto p-4 text-white '>
      {/* <button  
        onClick={getData}
        className='bg-green-600 text-white active:scale-95 p-2 rounded  '> 
        Get Data
      </button> */}

      <div className='flex h-[90%] flex-wrap gap-4 p-2  sm:overflow-auto'>
        {printUserData}
      </div>
      <div className='fixed bottom-0 left-0 w-full flex justify-center gap-6 items-center p-4 bg-black/90 backdrop-blur-md z-50 '>
        <button onClick={()=>{
          if (index>1) {
            setIndex(index-1)
            setUserData([])
          }

        }}
        className='bg-amber-500 text-bold
        text-black  font-semibold text-sm cursor-pointer active:scale-95 py-2 px-4 rounded '>Prev
        </button>
        <h3>Page {index}</h3>
        <button onClick={()=>{
          printUserData = 'loading...'
          setUserData([])
          setIndex(index+1)
        }}
       className='bg-amber-500 text-bold
        text-black  font-semibold text-sm cursor-pointer active:scale-95 py-2 px-4 rounded '>Next
        </button>
      </div>
    </div>
  )
}

export default App