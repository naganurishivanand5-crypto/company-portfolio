import {useState} from "react";

import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

import ProjectCard from "../../components/projects/ProjectCard";



function Projects(){


const projects=[


{

title:"CRM Management System",

client:"ABC Technologies",

timeline:"6 Months",

category:"Web",

tags:[
"React",
"Django",
"PostgreSQL"
],

image:
"https://images.unsplash.com/photo-1553877522-43269d4ea984"

},



{

title:"Mobile Banking Application",

client:"Finance Corp",

timeline:"8 Months",

category:"Mobile",

tags:[
"React Native",
"API",
"Cloud"
],

image:
"https://images.unsplash.com/photo-1551650975-87deedd944c3"

},



{

title:"Cloud Migration Platform",

client:"Global Solutions",

timeline:"10 Months",

category:"Cloud",

tags:[
"AWS",
"Docker",
"DevOps"
],

image:
"https://images.unsplash.com/photo-1451187580459-43490279c0fa"

}



];



const [filter,setFilter]=useState("All");

const [search,setSearch]=useState("");



const filteredProjects = projects.filter((project)=>{


const categoryMatch =

filter==="All" ||

project.category===filter;



const searchMatch =

project.title
.toLowerCase()
.includes(search.toLowerCase());



return categoryMatch && searchMatch;


});



return(

<>


<Navbar/>


<section className="projects-hero">


<div className="container text-center">


<h1>
Our Projects
</h1>


<p>
Explore our successful digital solutions.
</p>


</div>


</section>






<section className="projects-section">


<div className="container">


<h2 className="section-title">

Portfolio

</h2>




<div className="row mb-5">


<div className="col-md-6">


<input

type="text"

className="form-control"

placeholder="Search Projects"

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>


</div>



<div className="col-md-6">


<select

className="form-control"

onChange={(e)=>setFilter(e.target.value)}

>


<option>
All
</option>


<option>
Web
</option>


<option>
Mobile
</option>


<option>
Cloud
</option>


</select>


</div>


</div>





<div className="row">


{

filteredProjects.map((project,index)=>(


<ProjectCard

key={index}

project={project}

/>


))


}


</div>



</div>


</section>





<section className="case-section">


<div className="container text-center">


<h2>
Have a Project Idea?
</h2>


<p>
Let's create your next digital product.
</p>


<button className="btn btn-primary">

Contact Us

</button>


</div>


</section>



<Footer/>


</>

)

}


export default Projects;