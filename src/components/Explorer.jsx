import React from 'react'
import { useSelector } from 'react-redux'
import Folder from './Folder'

const Explorer = () => {
    const tree = useSelector((state)=>state.file.tree)
    const searchTerm = useSelector((state)=>state.file.searchTerm)
  return (
    <div className='sidebar'>
      <h3 style={{ padding:'15px'}}>Explorer</h3>
      <Folder folder={tree}
      searchTerm={searchTerm}/>
    </div>
  )
}

export default Explorer
