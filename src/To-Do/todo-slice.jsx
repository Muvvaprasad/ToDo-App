import { createSlice } from "@reduxjs/toolkit";

let initialState={
        archiveList:[],
        archiveCount:0
    }

const TodoSlice=createSlice({
    name:'TodoSlice',
    initialState,
    reducers:{
        addToArchive:(state,action)=>
        {
            state.archiveList.push(action.payload)
            state.archiveCount=state.archiveList.length
        }
    }
})

export const {addToArchive} =TodoSlice.actions
export default TodoSlice.reducer