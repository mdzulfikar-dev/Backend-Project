import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import axios from 'axios'


function App() {
  const [details, setNotes] = useState([])

 function fetchNotes(){
   axios.get("http://localhost:3000/notes")
  .then((res)=>{
    setNotes(res.data.note)
  

  })

 }
 useEffect(()=>{
  fetchNotes()
 },[])

 function formHandler(e){
   e.preventDefault()
  //  const {name,roll,details} = e.terget.elements
  //  console.log(e.target.elements)

  const {name,roll,details} = e.target.elements
  console.log(name.value,roll.value,details.value)
  axios.post('http://localhost:3000/notes',{
    name:name.value,
    roll:roll.value,
    details:details.value
  })
  .then(res=>{
    console.log(res.data)
    fetchNotes()
  })

 } 

 function deleteHandler(noteId){
  console.log(noteId)

  axios.delete('http://localhost:3000/notes/'+noteId)
  .then(res=>{
    // console.log(res.data)
    fetchNotes()
  })
 }

 






  

  return (
    <> 
      <form className='create-note' onSubmit={formHandler} >
        <input name='name' type="text" placeholder='Enter your name' />
        <input name='roll' type="text" placeholder='Enter your roll number' />
        <input name='details' type="text" placeholder='Enter your designation' />
        <button>Create note</button>

      </form>
     <div className="notes">
         {details.map((note)=>{
          return <div className="note">
            <h1>{note.name}</h1>
            <h4>{note.roll}</h4>
            <p>{note.details}</p>
            <button onClick={()=>{deleteHandler(note._id)}}>Delete</button>
           
          </div>
         })}

     </div>



    
    </>
  )
}

export default App
