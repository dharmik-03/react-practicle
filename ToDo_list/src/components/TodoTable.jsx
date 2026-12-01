import React from 'react'

const TodoTable = ({ todo, Delete, editTodo }) => {




    return (
        <>


            <div>


                <table border={3}>
                    <thead>
                        <tr>
                            <th>Sr No.</th>
                            <th>Task</th>
                            <th>Description</th>
                            <th colSpan={2}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {todo.map((p, index) => {
                            return (
                                <tr key={p.id}>
                                    <td>{index + 1}</td>
                                    <td>{p.task}</td>
                                    <td>{p.description}</td>
                                    <td><button onClick={() => editTodo(index)}>Edit</button></td>
                                    <td><button onClick={() => Delete(index)}>Delete</button></td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default TodoTable