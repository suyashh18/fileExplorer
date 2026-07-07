const fileSystem ={
    id:'root',
    name:'Root',
    type:'folder',
    expanded:true,
    children:[
        {
            id:'1',
            name:'src',
            type:'folder',
            expanded:false,
            children:[
                {
                    id:'2',
                    name:'App.jsx',
                    type:'file',
                    content:`'import React from 'react'
import Toolbar from './components/Toolbar'
import Explorer from './components/Explorer'
import ContentArea from './components/ContentArea'

const App = () => {
  return (
    <div className='app'>
      <Toolbar/>
      <div className='container'>
    <Explorer/>
    <ContentArea/>
      </div>
    </div>
  )
}

export default App
'`
                },
                {
                    id:'3',
                    name:'index.css',
                    type:'file',
                    content:`@import "tailwindcss";

*{
  margin:0;
  padding:0;
  box-sizing: border-box;
}

body{
  background: #f5f5f5;
}
.app{
  height: 100vh;
}
.container{
  display: flex;
  height: calc(100vh-60px);

}
.sidebar{
  width: 300px;
  background: rgb(202, 198, 198);
  border-right: 1px solid #ddd;
  overflow:auto
}
.content{
  flex:1;
  background: #aeabab;
  padding: 20px;
}
.toolbar{
  background: #181818;
  height: 55px;
}
.folder-row{
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 10px;
}
.folder-left{
  display: flex;
  align-items: center;
  gap:8px;
  cursor:pointer
}
.actions{
  display: flex;
  gap: 10px;
}

@media(max-width:768px){
  .container{
    flex-direction: column;
  }
  .sidebar{
    width:100%;
    height: 40%;
  }
  .content{
    height: 60%;
  }
}
`
                }
            ]
        },
        {
            id:'4',
            name:'package.json',
            type:'file',
            content:'{}'
        }
    ]
}

export default fileSystem