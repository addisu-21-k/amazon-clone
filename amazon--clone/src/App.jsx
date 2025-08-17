import { useContext, useEffect, useState } from 'react'
import './App.css'
import Routing from './Routing'
import { DataContext } from './DataProvider/DataProvider'
import { auth } from './Utility/firebase'
import {Type} from '../src/Utility/action.type'
function App() {
const [{user},dispatch]=useContext(DataContext)
useEffect(()=>{
      auth.onAuthStateChanged((authUser)=>{
        if(authUser){
          dispatch({
            type:Type.SET_USER,
            user:authUser
          })
        }
        else{
          dispatch({
            type:Type.SET_USER,
            user:null
          })
        }

      })
},[])



  return (
    <>
   <Routing/>
  
    </>
  )
}

export default App
