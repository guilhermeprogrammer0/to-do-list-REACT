import React from "react";

function TodoItem({task,onDelete}){
    return (
        <li>
            <span className="font-bold text-blue-600 p-1">{task.text}</span>
            <button className="bg-red-800 text-white rounded-sm w-[30px]" onClick={()=>onDelete(task.id)}>X</button>
        </li>
    );
}
export default TodoItem;