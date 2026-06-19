function ProjectCard({project}){


return(

<div className="col-lg-4 col-md-6 mb-4">


<div className="project-card">


<img

src={project.image}

alt={project.title}

className="img-fluid project-image"

/>


<div className="project-content">


<h3>
{project.title}
</h3>


<p>
<strong>Client:</strong> {project.client}
</p>


<p>
<strong>Timeline:</strong> {project.timeline}
</p>



<div className="technology-tags">


{
project.tags.map((tag,index)=>(

<span key={index}>
{tag}
</span>

))
}


</div>



<button className="btn btn-primary mt-3">

View Case Study

</button>



</div>


</div>


</div>


)

}


export default ProjectCard;