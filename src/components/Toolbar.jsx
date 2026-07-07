import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setSearchTerm } from '../redux/fileSlice'

const Toolbar = () => {
    const dispatch = useDispatch()
    const searchTerm = useSelector((state)=>state.file.searchTerm)
  return (
    <div className='toolbar' style={{
        height:'60px',
        background:'#222',
        color:'white',
        displat:'flex',
        alignItems:'center',
        justifyContent:'space-between',
        padding:"0 20px"

    }}>
      <h2>File Explorer</h2>
      <input type="text" placeholder='Search...' style={{padding:"8px" ,
        width:"250px",
       borderRadius:"5px",
        
        border:'none'

      }} value={searchTerm} 
      onChange={(e)=>dispatch(setSearchTerm(e.target.value))} />
    </div>
  )
}

export default Toolbar
