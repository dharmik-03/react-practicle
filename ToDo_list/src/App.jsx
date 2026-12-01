import React, { useState } from 'react'
import TodoTable from './components/TodoTable'
import AddToDo from './components/AddToDo'

const App = () => {


  const InitialTools = [
    {
      id: 1,
      task: "lear react",
      description: "react basic terms",

    },
    {
      id: 2,
      task: "lear js",
      description: "js basic terms",

    },



  ]



  const [todo, setTodo] = useState(InitialTools)



  const AddTask = (input) => {
    const newtask = {
      id: Date.now(),
      task: input.task,
      description: input.description,
    }

    setTodo(prev => [...prev, newtask])
  }

  return (

    <>

      <AddToDo AddTask={AddTask} />
      <br /><br />
      <TodoTable todo={todo} />
    </>
  )
}

export default App