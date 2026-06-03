import UserTask from "./UserTask"
import "./UserTasks.css"




function UserTasks({userTask,deleteTask,toggleComplete}){


    return ( // the isCompleted boolean should be controlled by the checkbox 
        <div className="user-task-container">
            {userTask.map((taskItem)=>( // map loops through the userTask array and renders userTask?
                <UserTask key={taskItem.id} 
                task={taskItem} 
                deleteTask={deleteTask}
                toggleComplete={toggleComplete}
                /> // we are looping through the state array and calling the individual task for each item in the state array
            ))}
        </div>
    )
}

export default UserTasks