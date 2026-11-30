import React, { useState } from 'react'

const AddToDo = ({ AddTask }) => {



  const [input, setInput] = useState({
    task: "",
    description: ""
  })


  const handleChange = (field, e) => {
    setInput((prev) => {
      return {
        ...prev,
        [field]: e.target.value
      }
    })
  }


  const handleSubmit = (e) => {
    e.preventDefault()

    AddTask(input)



    console.log(input)

  }

  return (

    <>


      <form onSubmit={handleSubmit}>

        <input type="text" placeholder='Enter Task' value={input.task} onChange={(e) => handleChange("task", e)} />
        <br />
        <br />
        <input type="text" placeholder='Enter Description' value={input.description} onChange={(e) => handleChange("description", e)} />

        <br /><br />

        <button type='submit'>Add</button>
      </form>

    </>

  )
}

export default AddToDo