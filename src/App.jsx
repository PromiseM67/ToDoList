import './App.css'
import { useState } from 'react'
import TaskInput from './components/TaskInput'
import UserTasks from './components/UserTasks'

function App() {

  // need to implement a button checkbox logic and delete button logic
  const [input, setInput] = useState('') // the strings for added tasks
  const [userTask,setUserTask] = useState([{ // user tasks

    task:'Morning Meditation',
    isCompleted:false,
    id:crypto.randomUUID()

  },{task:'Read for 20 Minutes',
    isCompleted:false,
    id:crypto.randomUUID()
  },{task:'Buy Groceries',
    isCompleted:false,
    id:crypto.randomUUID()
  },
])

function toggleComplete(id){
  setUserTask( 
    userTask.map(task => //maps through each value of the array, map creates a brand new array
      task.id === id // if the task id matches
      ?{...task, isCompleted: !task.isCompleted} // if true, make a duplicate of task and negate the boolean value
      :task // if false, keep it the same
    )
  );
}

function deleteTask(id){
  setUserTask(userTask.filter(task => task.id !==id))
}

  return (
    <>

    
      <TaskInput
        input={input}
        setInput={setInput}
        addTask = {setUserTask}
        userTask = {userTask}

      />
      <UserTasks
        userTask = {userTask}
        deleteTask= {deleteTask} // pass it down to the child components
        toggleComplete={toggleComplete}

      />


    </>
  )
}

export default App
