import { createContext, useContext } from "react";

export const TodoContext = createContext({
    todos:[{
        id:1,
        completed:false,
        tittle:"Todo messages"
    }],
  addTodo : (todo)=>{},
    editTodo : (id,todo)=>{},
    deleteTodo:(id)=>{},
    toggleComplete:(id)=>{}
})

export const TodoProvider = TodoContext.Provider

export function useTodo (){
    return useContext(TodoContext)
}