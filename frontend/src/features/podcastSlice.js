import {
    createSlice,
    createAsyncThunk,
    
  } from "@reduxjs/toolkit";
  import auth from "./authSlice";
  import { act } from "react";
  
  const API_URL = "http://localhost:9000/api/podcast"
  
  export const addProduct = createAsyncThunk(  // создание
      "podcast/addpodcast",
      async  (_, { rejectWithValue })=> {
         
       
               try {
                 const response = await fetch(`${API_URL}/addpodcast`, 
                  
                  )
                  const data = (await response).json()
                 
                 
               if(!response.ok){
                      throw new Error(data.message ) || "ошибка при добавление товара"
                 }
                 return data
              } catch (error) {
                return rejectWithValue(error.message)
              }
      }
    )
   export const deletePodcast = createAsyncThunk( //  удаление
     "podcast/deletePodcast",
    async (id, { getState, rejectWithValue }) => {
       try {
        const token =  getState().auth.token
        if(!token){
          return rejectWithValue("нет токена")
        }
        const response = await fetch(`${API_URL}/deletePodcast/${id}`, {
          method: "DELETE",
          headers: {Authorization: `Bearer ${token}`}
        });
        const data = await response.json()
         if (!response.ok) {
           return rejectWithValue(data.message)|| "Ошибка при удалении подкаста";
         }
    return data
       } catch (err) {
         return rejectWithValue(err.message);
       }
     })
  
  export const podcast = createAsyncThunk(
    "podcast/podcast",// получение
    async (_, { rejectWithValue }) => {
      try {
       
        const response = await fetch(`${API_URL}/podcast`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });
  
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || "ммммм");
        }
        return data;
      } catch (error) {
        return rejectWithValue(error.message);
      }
    }
  );
  const podcastSlice = createSlice({
    name: "podcast",
    initialState: {
      items: [],
      token: localStorage.getItem("token") || null,
      error: null,
      loading: false,
    },
    reducers: {},
    extraReducers: (builder) => {
      builder
      // fetch
        .addCase(podcast.pending, (state) => {
          state.loading = true;
          state.error = null;
        })
        .addCase(podcast.fulfilled, (state, action) => {
          state.loading = false;
          state.token = action.payload.token;
          state.items = action.payload
        })
        .addCase(podcast.rejected, (state, action) => {
          state.loading = false;
          state.error = action.payload  //|| action.error.message;
        })
        // delete
        .addCase(deletePodcast.fulfilled,(state, action)=>{
          state.items = state.items.filter((podcast)=> podcast._id !== action.payload)
          
  
        })
        .addCase(deletePodcast.rejected,(state, action)=>{
          state.error=action.payload
        })
    },
  });
  export default podcastSlice.reducer;
  