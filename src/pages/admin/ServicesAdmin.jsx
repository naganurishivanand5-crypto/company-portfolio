import {useEffect,useState} from "react";

import Sidebar from "../../components/admin/Sidebar";
import Topbar from "../../components/admin/Topbar";

import {
getServices,
createService,
deleteService
} from "../../api/serviceApi";



function ServicesAdmin(){


const [services,setServices]=useState([]);

const [loading,setLoading]=useState(true);

const [error,setError]=useState("");



const [form,setForm]=useState({

title:"",
slug:"",
description:"",
technology:""

});





useEffect(()=>{

loadServices();

},[]);





async function loadServices(){


try{


setLoading(true);


const response = await getServices();


setServices(response.data);



}

catch(error){


setError(
"Unable to load services"
);


}

finally{


setLoading(false);


}


}







function handleChange(e){


setForm({

...form,

[e.target.name]:e.target.value

});


}






async function handleSubmit(e){


e.preventDefault();



try{


const response = await createService(form);



setServices([

...services,

response.data

]);



setForm({

title:"",
slug:"",
description:"",
technology:""

});


}


catch(error){


alert(
"Service creation failed"
);


}



}







async function removeService(id){


try{


await deleteService(id);



setServices(

services.filter(

item=>item.id!==id

)

);


}


catch(error){


alert(
"Delete failed"
);


}


}







return(

<div className="admin-container">


<Sidebar/>


<div className="admin-main">


<Topbar/>


<div className="admin-content">


<h2 className="mb-4">

Services Management

</h2>







{/* SERVICE FORM */}


<div className="card p-4 mb-4">


<h5>

Add New Service

</h5>



<form onSubmit={handleSubmit}>


<input

className="form-control mb-3"

name="title"

placeholder="Service Name"

value={form.title}

onChange={handleChange}

/>





<input

className="form-control mb-3"

name="slug"

placeholder="SEO Slug"

value={form.slug}

onChange={handleChange}

/>





<textarea

className="form-control mb-3"

name="description"

placeholder="Service Description"

value={form.description}

onChange={handleChange}

/>





<input

className="form-control mb-3"

name="technology"

placeholder="Technology Stack"

value={form.technology}

onChange={handleChange}

/>





<button

className="btn btn-primary"

>

Add Service

</button>


</form>


</div>









{/* SERVICE LIST */}



<div className="card p-4">


<h5>

Service List

</h5>


<hr/>



{

loading &&

<p>

Loading services...

</p>

}



{

error &&

<p className="text-danger">

{error}

</p>

}




<div className="row">


{

services.map((service)=>(


<div

className="col-lg-4 mb-4"

key={service.id}

>


<div className="card h-100">


<div className="card-body">


<h5>

{service.title}

</h5>



<p>

{service.description}

</p>




<p>

Technology:

{service.technology}

</p>





<button

className="btn btn-danger btn-sm"

onClick={()=>removeService(service.id)}

>

Delete

</button>



</div>


</div>


</div>


))


}



</div>


</div>



</div>


</div>


</div>


)

}


export default ServicesAdmin;