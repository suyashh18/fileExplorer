import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {deleteNodeByid, openFile, renameNodeById} from '../redux/fileSlice'
import { FaEdit, FaFileAlt, FaTrash } from 'react-icons/fa'

const File = ({file}) => {
    const dispatch = useDispatch()
    const handleRename = ()=>{
        const newName = prompt('Rename',file.name);
        if(!newName)return
        dispatch(renameNodeById({
            id:file.id,
            newName
        }))
    }
    const handleDelete = ()=>{
        dispatch(deleteNodeByid(file.id))
    }

    const searchTerm  = useSelector((state)=>state.file.searchTerm)
    if(searchTerm && !file.name.toLowerCase().includes(searchTerm.toLowerCase())){
        return null
    }
  return (
    <div style={{
        marginLeft:"30px",
        display:'flex',
        alignItems:"center",
        cursor:'pointer',
        padding:'5px',
    }} onClick={()=>dispatch(openFile(file))}>
        <FaFileAlt color='gray'/>
        <span style={{marginLeft:'8px'}}>{file.name}</span>
        <FaEdit onClick={handleRename}/>
                    <FaTrash onClick={handleDelete}/>
    </div>
  )
}

export default File
