function ServiceCard({icon,title,description}){


return(

<div className="col-lg-4 col-md-6 mb-4">


<div className="service-box">


<div className="service-icon">

<i className={icon}></i>

</div>


<h3>
{title}
</h3>


<p>
{description}
</p>


<button className="btn btn-outline-primary">

View Details

</button>


</div>


</div>


)

}


export default ServiceCard;