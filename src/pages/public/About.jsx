import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";


function About(){


return(

<>

<Navbar/>


<section className="about-hero">


<div className="container text-center">


<h1>
About Our Company
</h1>


<p>
We create innovative digital solutions
that help businesses grow.
</p>


</div>


</section>



{/* Company Introduction */}

<section className="company-intro">


<div className="container">


<div className="row align-items-center">


<div className="col-lg-6">


<h2>
Who We Are
</h2>


<p>

We are a technology company focused on
building modern web applications,
enterprise software and digital platforms.

</p>


<p>

Our mission is to combine creativity,
technology and business strategy to
deliver scalable solutions.

</p>


</div>



<div className="col-lg-6">


<img

src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"

alt="team"

className="img-fluid rounded"

/>


</div>



</div>


</div>


</section>




{/* Mission Vision Values */}


<section className="values-section">


<div className="container">


<h2 className="section-title">

Mission Vision & Values

</h2>



<div className="row">


<div className="col-md-4">


<div className="value-card">


<i className="bi bi-bullseye"></i>


<h4>
Our Mission
</h4>


<p>

Deliver reliable and innovative
technology solutions.

</p>


</div>


</div>



<div className="col-md-4">


<div className="value-card">


<i className="bi bi-eye"></i>


<h4>
Our Vision
</h4>


<p>

Become a trusted global technology
partner.

</p>


</div>


</div>



<div className="col-md-4">


<div className="value-card">


<i className="bi bi-award"></i>


<h4>
Our Values
</h4>


<p>

Quality, Innovation, Trust and
Customer Success.

</p>


</div>


</div>



</div>


</div>


</section>






{/* Timeline */}


<section className="timeline-section">


<div className="container">


<h2 className="section-title">

Our Journey

</h2>



<div className="timeline">


<div className="timeline-item">


<h4>
2018
</h4>


<p>
Company founded with a vision
to deliver digital solutions.
</p>


</div>



<div className="timeline-item">


<h4>
2021
</h4>


<p>
Expanded services into enterprise
software development.
</p>


</div>




<div className="timeline-item">


<h4>
2024
</h4>


<p>
Successfully completed multiple
international projects.
</p>


</div>



<div className="timeline-item">


<h4>
2026
</h4>


<p>
Building next generation
technology platforms.
</p>


</div>


</div>


</div>


</section>






{/* Leadership */}


<section className="leadership-section">


<div className="container">


<h2 className="section-title">

Leadership Team

</h2>



<div className="row">



<div className="col-md-4">


<div className="team-card">


<img

src="https://randomuser.me/api/portraits/men/32.jpg"

alt="CEO"

/>


<h4>
John Smith
</h4>


<p>
Chief Executive Officer
</p>


</div>


</div>




<div className="col-md-4">


<div className="team-card">


<img

src="https://randomuser.me/api/portraits/women/44.jpg"

alt="Manager"

/>


<h4>
Sarah Williams
</h4>


<p>
Project Director
</p>


</div>


</div>





<div className="col-md-4">


<div className="team-card">


<img

src="https://randomuser.me/api/portraits/men/65.jpg"

alt="CTO"

/>


<h4>
Michael Brown
</h4>


<p>
Technology Head
</p>


</div>


</div>



</div>


</div>


</section>




<Footer/>


</>

)

}


export default About;