import axios from "axios";


const API = axios.create({

baseURL:"http://127.0.0.1:8000/api/v1",

headers:{

"Content-Type":"application/json"

}

});



// Attach JWT token automatically

API.interceptors.request.use(

(config)=>{


const user = JSON.parse(

localStorage.getItem("user")

);



if(user?.token){


config.headers.Authorization =
`Bearer ${user.token}`;


}



return config;


},


(error)=>{

return Promise.reject(error);

}


);



export default API;