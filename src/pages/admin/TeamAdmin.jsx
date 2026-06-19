import {useEffect,useState} from "react";


import Sidebar from "../../components/admin/Sidebar";
import Topbar from "../../components/admin/Topbar";


import {

getTeam,

createTeamMember,

deleteTeamMember

} from "../../api/teamApi";





function TeamAdmin(){


const [members,setMembers]=useState([]);

const [loading,setLoading]=useState(true);

const [error,setError]=useState("");




const [form,setForm]=useState({

name:"",

designation:"",

department:"",

bio:"",

image:""

});






useEffect(()=>{


loadTeam();


},[]);







async function loadTeam(){


try{


setLoading(true);


const response=await getTeam();


setMembers(response.data);



}

catch(error){


setError(
"Unable to load team members"
);


}


finally{


setLoading(false);


}


}








function handleChange(e){


setForm({

...form,

[e.target.name]:e.target.value

});


}








async function handleSubmit(e){


e.preventDefault();



try{


const response = await createTeamMember(form);



setMembers([

...members,

response.data

]);




setForm({

name:"",

designation:"",

department:"",

bio:"",

image:""

});



}


catch(error){


alert(
"Member creation failed"
);


}


}







async function removeMember(id){


try{


await deleteTeamMember(id);



setMembers(

members.filter(

member=>member.id!==id

)

);



}

catch(error){


alert(
"Delete failed"
);


}


}







return(

<div className="admin-container">


<Sidebar/>


<div className="admin-main">


<Topbar/>



<div className="admin-content">


<h2 className="mb-4">

Team Management

</h2>







{/* ADD MEMBER */}


<div className="card p-4 mb-4">


<h5>

Add Team Member

</h5>



<input

className="form-control mb-3"

name="name"

placeholder="Name"

value={form.name}

onChange={handleChange}

/>




<input

className="form-control mb-3"

name="designation"

placeholder="Designation"

value={form.designation}

onChange={handleChange}

/>





<input

className="form-control mb-3"

name="department"

placeholder="Department"

value={form.department}

onChange={handleChange}

/>





<textarea

className="form-control mb-3"

name="bio"

placeholder="Short Bio"

value={form.bio}

onChange={handleChange}

/>





<input

className="form-control mb-3"

name="image"

placeholder="Profile Image URL"

value={form.image}

onChange={handleChange}

/>





<button

className="btn btn-primary"

onClick={handleSubmit}

>

Add Member

</button>



</div>








{/* TEAM LIST */}


<div className="row">


{

loading &&

<p>

Loading team members...

</p>

}





{

error &&

<p className="text-danger">

{error}

</p>

}







{

members.map((member)=>(


<div

className="col-lg-4 mb-4"

key={member.id}

>


<div className="card team-admin-card">



<img

src={member.image}

alt={member.name}

/>



<div className="card-body">


<h5>

{member.name}

</h5>


<p>

{member.designation}

</p>



<p>

{member.department}

</p>



<p>

{member.bio}

</p>




<button

className="btn btn-danger btn-sm"

onClick={()=>removeMember(member.id)}

>

Delete

</button>



</div>


</div>


</div>


))


}



</div>



</div>


</div>


</div>


)

}


export default TeamAdmin;