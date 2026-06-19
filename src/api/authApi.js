import API from "./axios";



export const loginAPI=(data)=>{


return API.post(

"/auth/token/",

data

);


};