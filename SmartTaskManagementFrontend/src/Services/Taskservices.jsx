import api from "./api";

export const gettask = () =>{
    return api.get("/tasks");
}

export const addtasks = (data)=>{
    return api.post("/add/tasks",data);

}

export const deletetask = (id) => {
    return api.delete(`/tasks/${id}`);
}

export const completeTask = (id) =>{
    return api.patch(`/tasks/${id}/complete`);
}

export const updateTask = (id,task) =>{
    return api.put(`/tasks/${id}`,task);
}