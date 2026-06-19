import {useState} from "react";
import Sidebar from "../../components/admin/Sidebar";
import Topbar from "../../components/admin/Topbar";

function Leads(){

const [leads,setLeads] = useState([

{
id:1,
name:"Ravi Kumar",
email:"ravi@gmail.com",
phone:"9876543210",
message:"Need website for business",
status:"New"
},

{
id:2,
name:"Anita",
email:"anita@gmail.com",
phone:"9123456780",
message:"Interested in portfolio site",
status:"In Progress"
},

{
id:3,
name:"John",
email:"john@gmail.com",
phone:"9988776655",
message:"Looking for CRM system",
status:"Resolved"
}

]);



function changeStatus(id,newStatus){

const updated = leads.map((lead)=>{

if(lead.id === id){
return {...lead,status:newStatus};
}

return lead;

});

setLeads(updated);
}



function deleteLead(id){

setLeads(leads.filter((l)=>l.id !== id));

}



return(

<div className="admin-container">


<Sidebar/>


<div className="admin-main">


<Topbar/>


<div className="admin-content">


<h2 className="mb-4">
Contact Leads
</h2>



<div className="table-responsive">


<table className="table table-hover">


<thead>

<tr>

<th>Name</th>
<th>Email</th>
<th>Phone</th>
<th>Message</th>
<th>Status</th>
<th>Actions</th>

</tr>

</thead>



<tbody>

{leads.map((lead)=>(

<tr key={lead.id}>

<td>{lead.name}</td>
<td>{lead.email}</td>
<td>{lead.phone}</td>
<td>{lead.message}</td>



<td>

<select
value={lead.status}
onChange={(e)=>changeStatus(lead.id,e.target.value)}
className="form-select"
>

<option>New</option>
<option>In Progress</option>
<option>Resolved</option>

</select>

</td>



<td>

<button
className="btn btn-danger btn-sm"
onClick={()=>deleteLead(lead.id)}
>

Delete

</button>

</td>


</tr>

))}

</tbody>



</table>


</div>


</div>


</div>


</div>

)

}

export default Leads;