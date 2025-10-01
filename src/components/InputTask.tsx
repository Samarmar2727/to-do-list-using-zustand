
import { useState } from "react";
import {useTodoStore} from "../stores/TodosStore";



export default function InputTask () {
    const addTask = useTodoStore ((state) => state.addTask);
    const [input, setInput] = useState('');

    function AddHandler (){
          if(input.trim()){
            addTask(input);
            setInput("")
          }

    }
      


    return (
        <div style={{display:"flex", alignItems:"center", justifyContent: "space-around", gap: "8px",
                   margin: "10px 0"}}>
            <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="Add Your Task..."
            style={{
            flex: 1,
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid navy",
            outline: "none"
            }}
            />
            <button onClick={AddHandler}
                    style={{backgroundColor:"brown", 
                            color: "white",
                            fontWeight:"bold",
                            padding: "8px 16px",
                            borderRadius: "6px",
                            border: "none",
                            cursor: "pointer"}}>Add
            </button>
        </div>


    )
};