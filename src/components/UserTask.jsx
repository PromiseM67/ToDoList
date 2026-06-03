import "./UserTask.css"

function UserTask({task, deleteTask,toggleComplete}){
    // this is the individal task, this how each and every task should look within the task array

    // deletes task by removing it from the array which probably needs to be done in the task


    return (
        <div className="user-task-container">
            <div className="user-task">
                <input type="checkbox" 
                checked ={task.isCompleted} 
                onChange={()=>toggleComplete(task.id)}

                /> 
                {task.task}
                <button onClick={()=>deleteTask(task.id)} className="delete-button">Delete</button> 
            </div>
        </div>
    )
}

export default UserTask