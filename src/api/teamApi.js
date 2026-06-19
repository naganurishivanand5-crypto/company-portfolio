import API from "./axios";


// Get all team members

export const getTeam = ()=>{

return API.get(
"/public/team/"
);

};



// Create team member

export const createTeamMember=(data)=>{

return API.post(
"/admin/team/",
data
);

};



// Update team member

export const updateTeamMember=(id,data)=>{

return API.put(

`/admin/team/${id}/`,

data

);

};



// Delete team member

export const deleteTeamMember=(id)=>{

return API.delete(

`/admin/team/${id}/`

);

};