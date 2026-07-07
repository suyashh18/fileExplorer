import { createSlice } from "@reduxjs/toolkit"
import fileSystem from "../data/fileSystem"
import {v4 as uuid} from 'uuid'


const initialState = {
    tree:fileSystem,
    selectedFile:null,
    serachTerm:""


}

const insertNode = (folder,parentId, newNode) =>{
    if(folder.id === parentId){
        folder.children.push(newNode);
        return 
    }
    folder.children?.forEach((child)=>{
        if(child.type === 'folder'){
            insertNode(child,parentId,newNode)
        }
    })
}
const deleteNode = (folder,nodeId)=>{
    if(!folder.children)return
    folder.children = folder.children.filter((child)=>child.id !== nodeId)
    folder.children.forEach((child)=>{
        if(child.type === 'folder'){
            deleteNode(child,nodeId)
        }
    })
}

const renameNode=  (folder,nodeId,newName)=>{
    if(folder.id === nodeId)
{
    folder.name = newName;
    return 
}
folder.children?.forEach((child)=>{
    if(child.id === nodeId){
        child.name = newName;
    }
    else if(child.type ==='folder'){
        renameNode(child,nodeId,newName)
    }
})
}

const fileSlice = createSlice({
    name:'file',
    initialState,
    reducers:{
        openFile:(state,action)=>{
            state.selectedFile = action.payload
        },
        createFolder:(state,action) =>{
            const{parentId,name}= action.payload
            const folder = {
                id:uuid(),
                name,
                type:'folder',
                expanded:false,
                children:'[]'
            }
            insertNode(state.tree,parentId,folder)
        },
        createFile:(state,action)=>{
            const {parentId,name}=action.payload
            const file={
                id:uuid(),
                name,
                type:'file',
                content:''
            }
            insertNode(state.tree,parentId,file)
        },
        deleteNodeByid:(state,action)=>{
            deleteNode(state.tree,action.payload)
        },
        renameNodeById:(state,action)=>{
            const{id,newName} = action.payload
            renameNode(state.tree,id,newName)
        },
        setSearchTerm:(state,action)=>{
            state.serachTerm = action.payload
        }
    },
})

export const {openFile,createFolder,createFile,deleteNodeByid,renameNodeById,setSearchTerm} = fileSlice.actions

export default fileSlice.reducer