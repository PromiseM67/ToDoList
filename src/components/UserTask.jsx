function UserTask({task, deleteTask,toggleComplete}){
    // this is the individal task, this how each and every task should look within the task array

    // deletes task by removing it from the array which probably needs to be done in the task


    return (
        <div>
            <input type="checkbox" 
            checked ={task.isCompleted} 
            onChange={()=>toggleComplete(task.id)}

            /> 
            <h3>{task.task}</h3>
            <button onClick={()=>deleteTask(task.id)}>Delete</button> 
        </div>
    )
}

export default UserTask