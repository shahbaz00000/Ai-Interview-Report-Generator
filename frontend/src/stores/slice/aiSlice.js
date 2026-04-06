import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import handleInterviewApi from "../../services/aiServices";

export const interviewThunk = createAsyncThunk("interview/createReport",
    async(data,token)=>{

        try{
            const response = await handleInterviewApi(data,token);
            return response;
        }
        catch(error){
            throw error;
        }
    }
)


const initialState = {
    interviewReport:null,
    isLoading:false,
    isError:null
}

const interviewSlice = createSlice({
    name: 'interview',
    initialState: initialState,
    reducers: {
        setInterviewReport:(state,action)=>{
            state.interviewReport = action.payload;

        },
        addInterviewReport:(state,action)=>{
            state.interviewReport = action.payload;
        },
        deleteInterviewReport:(state,action)=>{
            state.interviewReport = state.interviewReport.filter(report => report.id !== action.payload);
        }
    },
    extraReducers: (builder)=>{
        builder.addCase(interviewThunk.pending, (state)=>{
            state.isLoading = true;
            state.isError = null;
        });
        builder.addCase(interviewThunk.fulfilled, (state,action)=>{
            state.isLoading = false;
            state.interviewReport = action.payload;
        });
        builder.addCase(interviewThunk.rejected, (state,action)=>{
            state.isLoading = false;
            state.isError = action.payload || "Failed to generate interview report";
        });
    }
});

export const {setInterviewReport, addInterviewReport, deleteInterviewReport} = interviewSlice.actions;

export default interviewSlice.reducer;