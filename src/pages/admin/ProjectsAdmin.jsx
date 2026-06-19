import {useEffect,useState} from "react";

import Sidebar from "../../components/admin/Sidebar";
import Topbar from "../../components/admin/Topbar";

import {
getProjects,
createProject,
deleteProject
} from "../../api/projectApi";



function ProjectsAdmin(){


const [projects,setProjects]=useState([]);

const [loading,setLoading]=useState(true);

const [error,setError]=useState("");



const [form,setForm]=useState({

title:"",
category:"",
client:"",
duration:"",
technology:"",
description:""

});





useEffect(()=>{

loadProjects();

},[]);





async function loadProjects(){


try{


setLoading(true);


const response=await getProjects();


setProjects(response.data);



}

catch(err){


setError(
"Unable to load projects"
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


const response=

await createProject(form);



setProjects([

...projects,

response.data

]);



setForm({

title:"",
category:"",
client:"",
duration:"",
technology:"",
description:""

});


}

catch(err){


alert(
"Project creation failed"
);


}


}







async function removeProject(id){


try{


await deleteProject(id);



setProjects(

projects.filter(

item=>item.id!==id

)

);


}


catch(err){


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

Projects Management

</h2>






{/* ADD PROJECT FORM */}



<div className="card p-4 mb-4">


<h5>

Add New Project

</h5>



<form onSubmit={handleSubmit}>


<input

className="form-control mb-3"

name="title"

placeholder="Project Title"

value={form.title}

onChange={handleChange}

/>




<input

className="form-control mb-3"

name="category"

placeholder="Category"

value={form.category}

onChange={handleChange}

/>





<input

className="form-control mb-3"

name="client"

placeholder="Client Name"

value={form.client}

onChange={handleChange}

/>





<input

className="form-control mb-3"

name="duration"

placeholder="Project Duration"

value={form.duration}

onChange={handleChange}

/>





<input

className="form-control mb-3"

name="technology"

placeholder="Technology Stack"

value={form.technology}

onChange={handleChange}

/>





<textarea

className="form-control mb-3"

name="description"

placeholder="Project Description"

value={form.description}

onChange={handleChange}

/>




<button

className="btn btn-primary"

>

Add Project

</button>



</form>


</div>







{/* PROJECT LIST */}



<div className="card p-4">


<h5>

Project List

</h5>


<hr/>



{

loading &&

<p>

Loading projects...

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

projects.map((project)=>(



<div

className="col-lg-4 mb-4"

key={project.id}

>


<div className="card h-100">


<div className="card-body">


<h5>

{project.title}

</h5>


<p>

Category:

{project.category}

</p>


<p>

Client:

{project.client}

</p>


<p>

Technology:

{project.technology}

</p>



<p>

{project.description}

</p>



<button

className="btn btn-danger btn-sm"

onClick={()=>removeProject(project.id)}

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


export default ProjectsAdmin;