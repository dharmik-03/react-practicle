import React, { useState } from 'react'
import TodoTable from './components/TodoTable'
import AddToDo from './components/AddToDo'
import Status from './components/Status'

const App = () => {


  const Intialtask = [
    {
      id: 1,
      task: "learn react",
      description: "basic terms of react"
    },
    {
      id: 2,
      task: "lear Js",
      description: "method of Array"
    }
  ]



  const [todo, setTodo] = useState(Intialtask)
  const [index, setIndex] = useState(null)

  const newTask = (input) => {
    const newTODO = {
      id: Date.now(),
      task: input.task,
      description: input.description
    }

    setTodo((prev) => [...prev, newTODO])
  }



  const Delete = (index) => {
    setTodo(todo.filter((item, i) => i != index))
  }


  const editTodo = (index) => {
    setIndex(index)
  }

  const handleUpdate = (index, input) => {
    setTodo(prev => {
      const updateTodo = [...prev]

      updateTodo[index] = {
        ...updateTodo[index],
        task: input.task,
        description: input.description
      }

      return updateTodo
    })
    setIndex(null)
  }

  return (

    <>

      <Status todo={todo} />

      <AddToDo newTask={newTask} handleUpdate={handleUpdate} index={index} todo={todo} />
      <br /><br />

      <TodoTable todo={todo} Delete={Delete} editTodo={editTodo} />
    </>
  )
}

export default App