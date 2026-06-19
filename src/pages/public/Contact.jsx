import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

import ContactForm from "../../components/contact/ContactForm";



function Contact(){


return(

<>


<Navbar/>




<section className="contact-hero">


<div className="container text-center">


<h1>
Contact Us
</h1>


<p>
Let's discuss your next project.
</p>


</div>


</section>





<section className="contact-section">


<div className="container">


<div className="row">



{/* Form */}


<div className="col-lg-6">


<h2>
Send Inquiry
</h2>


<ContactForm/>


</div>





{/* Company Details */}


<div className="col-lg-6">


<div className="contact-info">


<h2>
Office Information
</h2>


<p>

📍 Chennai, Tamil Nadu, India

</p>


<p>

📞 +91 98765 43210

</p>


<p>

✉ info@company.com

</p>



<h4 className="mt-4">

Follow Us

</h4>


<div className="social-links">


<a 
href="https://www.linkedin.com"
target="_blank"
rel="noopener noreferrer"
>
LinkedIn
</a>



<a 
href="https://twitter.com"
target="_blank"
rel="noopener noreferrer"
>
Twitter
</a>



<a 
href="https://www.instagram.com"
target="_blank"
rel="noopener noreferrer"
>
Instagram
</a>



</div>


</div>


</div>


</div>


</div>


</section>






{/* Map */}


<section className="map-section">


<div className="container">


<h2 className="text-center mb-4">

Find Us

</h2>



<iframe

title="company-location"

src="https://maps.google.com/maps?q=Chennai&t=&z=13&ie=UTF8&iwloc=&output=embed"

width="100%"

height="350"

style={{border:0}}

loading="lazy"

>

</iframe>



</div>


</section>





<Footer/>


</>

)

}


export default Contact;