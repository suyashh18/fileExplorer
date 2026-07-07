import React from 'react'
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
