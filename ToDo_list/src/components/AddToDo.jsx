import React, { useEffect, useState } from 'react'

const AddToDo = ({newTask,index,todo,handleUpdate}) => {


    const [input, setInput] = useState({
        task: "",
        description: ""
    })

    useEffect(()=>{
        if(index!==null){
            setInput({
                task:todo[index].task,
                description:todo[index].description
            })
        }
    },[index])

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


        if(index!==null){
            handleUpdate(index,input)
        }else{
        newTask(input)

        }


        console.log(input)
    }
    return (


        <>


            <form onSubmit={handleSubmit}>
                <input type="text" placeholder='Enter Task' value={input.task} onChange={(e) => handleChange("task", e)} />
                <br /><br />
                <input type="text" placeholder='Enter Description' value={input.description} onChange={(e) => handleChange("description", e)} />

                <br />
                <br />
                <button type='submit'>{index!==null?"Update":"Add Todo"}</button>
            </form>
        </>
    )
}

export default AddToDo