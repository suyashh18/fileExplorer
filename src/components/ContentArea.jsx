import React from 'react'
import { useSelector } from 'react-redux'

const ContentArea = () => {
    const selectedFile = useSelector((state)=>state.file.selectedFile)
  return (
    <div className='content'>
        {selectedFile ?(
        <>
        <h2>{selectedFile.name}</h2>
        <hr />
        <pre style={{marginTop:"20px"}}>{selectedFile.content}</pre>
        </>):(<h2>Select a file</h2>)
        }
    </div>
  )
}

export default ContentArea
