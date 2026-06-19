import {useState} from "react";

import Sidebar from "../../components/admin/Sidebar";
import Topbar from "../../components/admin/Topbar";


function CompanyProfile(){


const [company,setCompany]=useState({

name:"Company Name",

logo:"",

email:"info@company.com",

phone:"+91 9876543210",

address:"Bangalore, Karnataka",

website:"https://company.com",

linkedin:"",

facebook:"",

instagram:""

});





function handleChange(e){

setCompany({

...company,

[e.target.name]:e.target.value

});

}





function saveProfile(){


alert("Company profile updated successfully");


console.log(company);


}




return(

<div className="admin-container">


<Sidebar/>



<div className="admin-main">


<Topbar/>



<div className="admin-content">


<h2 className="mb-4">

Company Profile Management

</h2>





<div className="card p-4">



<label>
Company Name
</label>

<input

className="form-control mb-3"

name="name"

value={company.name}

onChange={handleChange}

/>





<label>
Company Logo URL
</label>


<input

className="form-control mb-3"

name="logo"

value={company.logo}

onChange={handleChange}

/>





<label>
Primary Email
</label>


<input

className="form-control mb-3"

name="email"

value={company.email}

onChange={handleChange}

/>





<label>
Support Phone
</label>


<input

className="form-control mb-3"

name="phone"

value={company.phone}

onChange={handleChange}

/>





<label>
Office Address
</label>


<textarea

className="form-control mb-3"

name="address"

value={company.address}

onChange={handleChange}

/>





<label>
Website
</label>


<input

className="form-control mb-3"

name="website"

value={company.website}

onChange={handleChange}

/>






<h5 className="mt-3">

Social Media

</h5>




<input

className="form-control mb-3"

name="linkedin"

placeholder="LinkedIn URL"

value={company.linkedin}

onChange={handleChange}

/>




<input

className="form-control mb-3"

name="facebook"

placeholder="Facebook URL"

value={company.facebook}

onChange={handleChange}

/>




<input

className="form-control mb-3"

name="instagram"

placeholder="Instagram URL"

value={company.instagram}

onChange={handleChange}

/>





<button

className="btn btn-primary"

onClick={saveProfile}

>

Save Changes

</button>



</div>



</div>



</div>



</div>


)

}


export default CompanyProfile;