import React, { useState } from 'react'
import { FaEdit, FaFolder, FaFolderOpen, FaFolderPlus, FaTrash } from 'react-icons/fa'
import File from './File'
import { useDispatch } from 'react-redux'
import { createFile, createFolder, deleteNodeByid, renameNodeById } from '../redux/fileSlice'
import { FaFileCirclePlus } from 'react-icons/fa6'

const Folder = ({folder,searchTerm}) => {
    const [open, setOpen] = useState(folder.expanded || false)
    const dispatch = useDispatch();

    // const isVisible = folder.name.toLowerCase().includes(searchTerm.toLowerCase())
    if(searchTerm && !isVisible){
        const hasMatch = folder.children?.some((child)=>child.name.toLowerCase().includes(searchTerm.toLowerCase()))
        if(!hasMatch)return null
    }

   


    const handleCreateFolder = (e)=>{
        e.stopPropagation()
        const name =prompt("enter folder Name")
        if(!name || name.trim()===""){
            alert("folder name is required ")
            return}
        dispatch(createFolder({
            parentId:folder.id,
            name:name.trim(),
        }))
        setOpen(true)
    }
    const handleCreateFile = (e)=>{
        e.stopPropagation()
        const name = prompt("Enter file Name")

        if(!name || name.trim()==='')return
        dispatch(createFile({
            parentId:folder.id,
            name:name.trim()
        }))
        setOpen(true)
    }

    const handleRename = (e)=>{
        e.stopPropagation();
        const newName = prompt("new Name",folder.name)
        if(!newName)return 
        dispatch(renameNodeById({
            id:folder.id,
            newName
        }))
    }

    const handleDelete = (e)=>{
        e.stopPropagation()
        if(folder.id === 'root'){
            alert('Root folder cannot be deleted')
            return 
        }

        dispatch(deleteNodeByid(folder.id))
}

  return (
    <div style={{marginLeft: '15px'}} >
        <div className='folder-left' onClick={()=>setOpen(!open)}>
            {open ? <FaFolderOpen color='orange'/>:<FaFolder color='red' />}
            <span >{folder.name}</span>
            <div className='actions'>
            <FaFolderPlus  onClick={handleCreateFolder}/>
            <FaFileCirclePlus onClick={handleCreateFile}/>
            <FaEdit onClick={handleRename}/>
            <FaTrash  onClick={handleDelete}/>
            </div>

        </div>
        {open && folder.children?.map((item)=>{
            if(item.type === 'folder'){
                return <Folder key={item.id} folder={item} searchTerm={searchTerm}/>
            }
            return <File key={item.id} file={item}/>
        })}
    </div>
  )
}

export default Folder
