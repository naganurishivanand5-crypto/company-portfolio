import API from "./axios";


// Public contact form submission

export const submitInquiry=(data)=>{

return API.post(

"/public/leads/",

data

);

};




// Admin get all leads

export const getLeads=()=>{

return API.get(

"/admin/leads/"

);

};




// Update lead status

export const updateLeadStatus=(id,status)=>{


return API.patch(

`/admin/leads/${id}/`,

{
status
}

);


};




// Delete lead

export const deleteLead=(id)=>{


return API.delete(

`/admin/leads/${id}/`

);


};