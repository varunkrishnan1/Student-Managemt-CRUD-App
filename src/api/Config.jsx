import axios from "axios";

let api = axios.create({
    baseURL : 'https://server-yq5v.onrender.com'
})



export const getData = () =>{
  return api.get('/student')
}


export const postData = (data)=>{
    return api.post('/student',data)
}


export const deleteData = (id)=>{
    return api.delete(`/student/${id}`)
}

export const editData = (id,editedData)=>{
    return api.patch(`/student/${id}`,editedData)
}

