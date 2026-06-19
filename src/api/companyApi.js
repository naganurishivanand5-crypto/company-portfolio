import API from "./axios";


// Get company profile

export const getCompanyProfile = () => {

return API.get(
"/public/company-profile/"
);

};



// Update company profile

export const updateCompanyProfile = (data) => {

return API.put(
"/admin/company-profile/",
data
);

};