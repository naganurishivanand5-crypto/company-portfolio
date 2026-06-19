import API from "./axios";


// Public jobs list

export const getJobs = ()=>{

return API.get(
"/public/jobs/"
);

};



// Public apply form

export const submitApplication=(data)=>{

return API.post(

"/public/applications/",

data,

{
headers:{
"Content-Type":"multipart/form-data"
}
}

);

};




// Admin jobs

export const getApplications=()=>{

return API.get(

"/admin/applications/"

);

};




// Update application status

export const updateApplicationStatus=(id,status)=>{

return API.patch(

`/admin/applications/${id}/`,

{
status
}

);

};




// Delete application

export const deleteApplication=(id)=>{

return API.delete(

`/admin/applications/${id}/`

);

};