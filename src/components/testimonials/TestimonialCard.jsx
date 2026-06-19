function TestimonialCard({testimonial}){


return(

<div className="col-lg-4 col-md-6 mb-4">


<div className="testimonial-card">



<div className="company-logo">

<img

src={testimonial.logo}

alt="company logo"

/>

</div>




<div className="stars">

{

[1,2,3,4,5].map((star)=>(

<i 
key={star}
className="bi bi-star-fill"
>

</i>

))

}

</div>




<p className="testimonial-text">

"{testimonial.message}"

</p>




<h4>

{testimonial.name}

</h4>


<p className="reviewer-role">

{testimonial.role}

</p>



</div>


</div>

)

}


export default TestimonialCard;