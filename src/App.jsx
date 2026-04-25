import React, { useState } from 'react'


const App = () => {



const [title, setTitle] = useState('')
const [details, setDetails] = useState('')
const [task, setTask] = useState([])



const submitHandler = (e) => {
  e.preventDefault()

  const copyTask = [...task];
  copyTask.push({title,details})
  setTask(copyTask)

  setTitle('')
  setDetails('')
}


const deleteNote = (idx) => {
  const copyTask = [...task];
 
  copyTask.splice(idx,1)
  setTask(copyTask)
}



  return (
    <div className='h-screen lg:flex bg-linear-to-br from-gray-900 via-gray-800 to-black text-white '>
      
      <form onSubmit = {(e) => {
        submitHandler(e)
      }}className='flex gap-4 lg:w-1/2 flex-col p-10 items-start '>


        <h1 className='text-4xl font-bold'>ADD Notes</h1>

            {/* first input for heading */}
           <input 
             type="text" 
             placeholder='Enter Notes Heading'
             className='px-5 w-full font-medium py-2 border-2 outline-none rounded'
             value = {title}
             onChange={(e) => {
              setTitle(e.target.value)
             }}
         />

            {/* second detaild input for description */}
           <textarea 
             type="text" 
             className='px-5 w-full h-40 py-2 flex items-start flex-row font-medium border-2 outline-none rounded'
             placeholder='write Details Here'
             value={details}
             onChange={(e) => {
              setDetails(e.target.value)
             }}
         />


        <button className='bg-white active:scale-95 text-black w-full outline-none font-medium px-5 py-2 rounded'>Add Note</button>
        
     </form>

     <div className=' lg:w-1/2 lg:border-l-2  p-10'>
     <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto'>
          {task.map(function(elem,idx){
            

            return <div key={idx} className="flex justify-between flex-col items-start relative h-52 w-40 rounded-xl text-black py-9 pb-4 px-4 bg-[url('data:image/jpeg;base64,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')] 
             bg-cover bg-center bg-no-repeat ">
                <div>
                  <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
                  <p className='mt-2 leading-tight text-xs font-semibold text-gray-700'>{elem.details}</p>
                </div>    
                <button onClick={() => {
                  deleteNote(idx)
                }} className='w-full cursor-pointer active:scale-95 bg-red-600 py-1 text-xs rounded font-bold text-white'>Delete</button>
             </div>
          })}
        </div>
      </div>
    </div> 
  )

}

export default App
 