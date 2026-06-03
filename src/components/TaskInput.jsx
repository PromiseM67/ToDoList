import {  } from "react"
import App from "../App"
import "./TaskInput.css"

function TaskInput({input, setInput,userTask, addTask, isCompleted}){

    
    const handleKeyDown = (event) => { // allows me to click the enter key to create class instead of pressing the button
        if (event.key ==='Enter'){
            addToList()
        }
    }

    function saveInputText(event){
        console.log(event.target.value) // contains the value typed into the input
        setInput(event.target.value)
    }

    // function handleInputChange(event){
    //     setUserTask(event.target.value)

    // }

    function addToList(){ // adds things to the array but it doesnt add it immediately so i need to fix that
        // update, it does add it to the array
        const new_task = [
             // every time you add to an array in react, you need to duplicate and then add it
            {
                task:input,
                isCompleted:isCompleted,
                id:crypto.randomUUID()
            }, ...userTask // adds it to the top of the array
        ]
        if ( input !== ''){
            addTask(new_task)
        }
         // call the state function and then add the new task

        // console.log(userTask)
        setInput('') // supposed to clear input after submitting, doesnt work.
    }


    return (
        <div className="task-input-container">
            <button className="add-to-list-button" onClick={addToList} >+</button>  
            <input
            className="task-input"
            type="text"
            placeholder="Add a new task"
            value={input} // the input that is set by set input will the value in the input bar            
            onChange = {saveInputText}
            onKeyDown={handleKeyDown}
            
            />
              
        </div>
    )
}
export default TaskInput