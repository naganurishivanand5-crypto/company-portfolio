import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

import TestimonialCard from "../../components/testimonials/TestimonialCard";



function Testimonials(){



const testimonials=[


{

name:"Robert Johnson",

role:"CEO - Tech Solutions",

message:
"Excellent development team. They delivered our platform with great quality.",

logo:
"https://dummyimage.com/120x60"

},



{

name:"Emily Davis",

role:"Product Manager - Finance Corp",

message:
"Professional service and outstanding technical support.",

logo:
"https://dummyimage.com/120x60"

},



{

name:"Michael Lee",

role:"Founder - Startup Labs",

message:
"They transformed our idea into a successful digital product.",

logo:
"https://dummyimage.com/120x60"

}



];




return(

<>


<Navbar/>



<section className="testimonial-hero">


<div className="container text-center">


<h1>

Client Testimonials

</h1>


<p>

Trusted by businesses around the world.

</p>


</div>


</section>






<section className="testimonial-section">


<div className="container">


<h2 className="section-title">

What Our Clients Say

</h2>



<div className="row">


{

testimonials.map((item,index)=>(


<TestimonialCard

key={index}

testimonial={item}

/>


))

}


</div>


</div>


</section>






<section className="partner-section">


<div className="container text-center">


<h2>

Our Trusted Partners

</h2>



<div className="partner-logos">


<img 
src="https://dummyimage.com/150x70"
alt="partner"
/>


<img 
src="https://dummyimage.com/150x70"
alt="partner"
/>


<img 
src="https://dummyimage.com/150x70"
alt="partner"
/>



</div>



</div>


</section>




<Footer/>


</>

)

}


export default Testimonials;