import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

import ServiceCard from "../../components/services/ServiceCard";



function Services(){


const services=[


{
icon:"bi bi-code-slash",
title:"Web Development",
description:
"Modern responsive websites and enterprise applications."
},


{
icon:"bi bi-phone",
title:"Mobile Application",
description:
"Android and iOS applications with smooth user experience."
},


{
icon:"bi bi-cloud",
title:"Cloud Solutions",
description:
"Secure and scalable cloud infrastructure solutions."
},


{
icon:"bi bi-database",
title:"Database Solutions",
description:
"Reliable database architecture and management."
},


{
icon:"bi bi-shield-check",
title:"Cyber Security",
description:
"Security solutions to protect business data."
},


{
icon:"bi bi-gear",
title:"Software Consulting",
description:
"Technology consulting and digital transformation."
}


];



return(

<>

<Navbar/>


{/* Hero */}

<section className="services-hero">


<div className="container text-center">


<h1>
Our Services
</h1>


<p>

Complete technology solutions
for business growth.

</p>


</div>


</section>





{/* Services Grid */}

<section className="services-section">


<div className="container">


<h2 className="section-title">

What We Offer

</h2>



<div className="row">


{

services.map((service,index)=>(


<ServiceCard

key={index}

icon={service.icon}

title={service.title}

description={service.description}

/>


))


}


</div>


</div>


</section>






{/* Workflow */}


<section className="workflow-section">


<div className="container">


<h2 className="section-title">

Our Development Workflow

</h2>



<div className="row text-center">



<div className="col-md-3">

<div className="workflow-card">

<h4>
01
</h4>

<p>
Requirement Analysis
</p>

</div>

</div>



<div className="col-md-3">

<div className="workflow-card">

<h4>
02
</h4>

<p>
UI/UX Design
</p>

</div>

</div>



<div className="col-md-3">

<div className="workflow-card">

<h4>
03
</h4>

<p>
Development
</p>

</div>

</div>



<div className="col-md-3">

<div className="workflow-card">

<h4>
04
</h4>

<p>
Deployment
</p>

</div>

</div>



</div>


</div>


</section>






{/* Technology Stack */}


<section className="technology-section">


<div className="container">


<h2 className="section-title">

Technology Stack

</h2>


<div className="tech-list">


<span>
React JS
</span>


<span>
Django
</span>


<span>
Node JS
</span>


<span>
PostgreSQL
</span>


<span>
AWS
</span>


</div>


</div>


</section>






{/* Case Study */}


<section className="case-section">


<div className="container text-center">


<h2>
Need a Custom Solution?
</h2>


<p>

Our team builds scalable enterprise solutions.

</p>


<button className="btn btn-primary">

Start Project

</button>


</div>


</section>




<Footer/>


</>

)

}


export default Services;