function JobCard({job}){


return(

<div className="col-lg-4 col-md-6 mb-4">


<div className="job-card">


<div className="job-icon">

<i className="bi bi-briefcase"></i>

</div>



<h3>
{job.title}
</h3>



<p className="job-location">

<i className="bi bi-geo-alt"></i>

{job.location}

</p>



<p>

<strong>
Experience:
</strong>

{job.experience}

</p>



<p>

{job.description}

</p>



<div className="job-tags">


<span>
{job.type}
</span>


<span>
{job.department}
</span>


</div>



<button className="btn btn-primary mt-3">

Apply Now

</button>



</div>


</div>

)

}


export default JobCard;