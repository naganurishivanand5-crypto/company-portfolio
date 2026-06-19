import API from "./axios";


// Public Projects

export const getPublicProjects = ()=>{

return API.get(
"/public/projects/"
);

};



// Public Services

export const getPublicServices = ()=>{

return API.get(
"/public/services/"
);

};



// Public Company Profile

export const getCompanyProfile = ()=>{

return API.get(
"/public/company/"
);

};