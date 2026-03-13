import { createContext, useContext } from "react"

export const TodoContext = createContext({
    todos : [
        {
            id :1,
            todos :"Todos mgs",
            completed : false,
        }, {}, {}
    ],
    addTodo: (todo) => {},
    updateTodo: (id, todo) => {},
    deleteTdo: (id) => {},
    toggleComplete: (id) => {}
})


export const useTodo = () => {
    return useContext(TodoContext)
}

export const TodoProvider = TodoContext.Provider