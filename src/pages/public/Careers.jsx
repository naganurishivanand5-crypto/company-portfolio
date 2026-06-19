import {useState} from "react";

import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

import JobCard from "../../components/careers/JobCard";



function Careers(){


const jobs=[


{
title:"Frontend Developer",
location:"Chennai",
experience:"2+ Years",
type:"Full Time",
department:"Engineering",
description:
"Build responsive React applications with modern UI practices."
},



{
title:"Backend Developer",
location:"Remote",
experience:"3+ Years",
type:"Full Time",
department:"Engineering",
description:
"Develop secure APIs using Django REST Framework."
},



{
title:"UI/UX Designer",
location:"Chennai",
experience:"1+ Years",
type:"Full Time",
department:"Design",
description:
"Create modern user experiences and design systems."
}


];



const [search,setSearch]=useState("");



const filteredJobs = jobs.filter((job)=>


job.title
.toLowerCase()
.includes(search.toLowerCase())


);



return(

<>


<Navbar/>



<section className="career-hero">


<div className="container text-center">


<h1>

Build Your Career With Us

</h1>


<p>

Join our team and create impactful technology solutions.

</p>


</div>


</section>





<section className="career-section">


<div className="container">



<div className="career-search">


<input

type="text"

className="form-control"

placeholder="Search jobs..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>


</div>





<div className="row mt-5">


{

filteredJobs.map((job,index)=>(


<JobCard

key={index}

job={job}

/>


))

}


</div>


</div>


</section>







<section className="application-section">


<div className="container">


<div className="application-box">


<h2>

Submit Your Resume

</h2>



<form>



<input

className="form-control mb-3"

placeholder="Full Name"

/>



<input

className="form-control mb-3"

placeholder="Email"

/>




<input

type="file"

className="form-control mb-3"

accept=".pdf,.docx"

/>



<textarea

className="form-control mb-3"

placeholder="Message"

rows="4"

>

</textarea>



<button className="btn btn-primary">

Submit Application

</button>



</form>


</div>


</div>


</section>




<Footer/>


</>

)

}


export default Careers;