import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos : [{id: 1, text: "hello world"}]
}

function sayHello() {
     console.log("Hello world");
}


export const tosoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo:  {
            addTodo: (state, action) => {
                const todo ={
                    id: nanoid(), 
                    text: "action.payload"
                },
                state.todos.push(todo)
            }
            removeTodo: (state, action) => {
                state.todos = state.todos.filter((todo) => todo.id !== useActionState.payload)
            },
        }
    }
})

export const {addTodo, removeTodo} = tosoSlice.actions
export default tosoSlice.reducer