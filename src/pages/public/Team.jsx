import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

import TeamCard from "../../components/team/TeamCard";


function Team(){


const teamMembers=[


{
name:"Arun Kumar",
role:"Chief Executive Officer",
department:"Management",
bio:
"Leading company strategy and business growth.",
image:
"https://randomuser.me/api/portraits/men/32.jpg"
},


{
name:"Priya Sharma",
role:"UI/UX Lead",
department:"Design Team",
bio:
"Creating modern and user-friendly digital experiences.",
image:
"https://randomuser.me/api/portraits/women/44.jpg"
},


{
name:"Rahul Verma",
role:"Technical Lead",
department:"Engineering",
bio:
"Managing software architecture and development.",
image:
"https://randomuser.me/api/portraits/men/65.jpg"
},


{
name:"Sneha Patel",
role:"Project Manager",
department:"Operations",
bio:
"Handling project planning and delivery.",
image:
"https://randomuser.me/api/portraits/women/68.jpg"
},


{
name:"Vikram Singh",
role:"Backend Developer",
department:"Engineering",
bio:
"Building secure backend systems and APIs.",
image:
"https://randomuser.me/api/portraits/men/75.jpg"
},


{
name:"Anita Rao",
role:"HR Manager",
department:"Human Resources",
bio:
"Managing recruitment and employee experience.",
image:
"https://randomuser.me/api/portraits/women/65.jpg"
}


];



return(

<>


<Navbar/>



<section className="team-hero">


<div className="container text-center">


<h1>
Our Team
</h1>


<p>
Meet the people behind our success.
</p>


</div>


</section>





<section className="team-section">


<div className="container">


<h2 className="section-title">

Leadership & Team Members

</h2>



<div className="row">


{

teamMembers.map((member,index)=>(


<TeamCard

key={index}

member={member}

/>


))

}


</div>


</div>


</section>






<section className="case-section">


<div className="container text-center">


<h2>
Work With Our Experts
</h2>


<p>
Experienced professionals delivering quality solutions.
</p>


<button className="btn btn-primary">

Contact Team

</button>


</div>


</section>



<Footer/>


</>

)

}


export default Team;