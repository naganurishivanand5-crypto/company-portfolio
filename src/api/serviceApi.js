import API from "./axios";



export const getServices=()=>{


return API.get(

"/public/services/"

);


};



export const createService=(data)=>{


return API.post(

"/admin/services/",

data

);


};



export const updateService=(id,data)=>{


return API.put(

`/admin/services/${id}/`,

data

);


};



export const deleteService=(id)=>{


return API.delete(

`/admin/services/${id}/`

);


};