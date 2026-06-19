import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

import Hero from "../../components/home/Hero";
import Counter from "../../components/home/Counter";
import Testimonials from "../../components/home/Testimonials";


function Home(){

return(

<>

<Navbar/>

<Hero/>

<Counter/>


<section className="services-preview">

<div className="container">

<h2 className="section-title">
Our Services
</h2>


<div className="row">


<div className="col-lg-4 col-md-6">

<div className="service-card">

<i className="bi bi-code-slash"></i>

<h4>
Web Development
</h4>

<p>
Modern scalable web applications
for business growth.
</p>

</div>

</div>



<div className="col-lg-4 col-md-6">

<div className="service-card">

<i className="bi bi-phone"></i>

<h4>
Mobile Applications
</h4>

<p>
Powerful Android and iOS
applications.
</p>

</div>

</div>



<div className="col-lg-4 col-md-6">

<div className="service-card">

<i className="bi bi-cloud"></i>

<h4>
Cloud Solutions
</h4>

<p>
Secure cloud based enterprise
solutions.
</p>

</div>

</div>


</div>

</div>

</section>



<Testimonials/>



<section className="cta-section">

<div className="container text-center">

<h2>
Let's Build Something Great
</h2>


<p>
Contact our team for your next digital project.
</p>


<button className="btn btn-light">
Contact Us
</button>


</div>

</section>


<Footer/>


</>

)

}


export default Home;