import API from "./axios";



export const getProjects=()=>{


return API.get(

"/public/projects/"

);


};



export const createProject=(data)=>{


return API.post(

"/admin/projects/",

data

);


};



export const updateProject=(id,data)=>{


return API.put(

`/admin/projects/${id}/`,

data

);


};



export const deleteProject=(id)=>{


return API.delete(

`/admin/projects/${id}/`

);


};