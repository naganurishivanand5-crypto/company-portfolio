import API from "./axios";



export const getDashboardStats = ()=>{


return API.get(

"/admin/dashboard/stats/"

);


};




export const getRecentActivities = ()=>{


return API.get(

"/admin/dashboard/activity/"

);


};