function TeamCard({member}){


return(

<div className="col-lg-4 col-md-6 mb-4">


<div className="team-member-card">


<img

src={member.image}

alt={member.name}

className="team-image"

/>


<div className="team-details">


<h3>
{member.name}
</h3>


<h5>
{member.role}
</h5>


<p className="department">

{member.department}

</p>


<p>

{member.bio}

</p>


</div>


</div>


</div>

)

}


export default TeamCard;