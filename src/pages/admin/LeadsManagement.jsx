import {useEffect,useState} from "react";


import Sidebar from "../../components/admin/Sidebar";
import Topbar from "../../components/admin/Topbar";


import {

getLeads,

updateLeadStatus,

deleteLead

} from "../../api/contactApi";




function LeadsManagement(){



const [leads,setLeads]=useState([]);

const [loading,setLoading]=useState(true);

const [error,setError]=useState("");




useEffect(()=>{


loadLeads();


},[]);





async function loadLeads(){


try{


setLoading(true);


const response=await getLeads();


setLeads(response.data);


}

catch(error){


setError(
"Unable to load inquiries"
);


}

finally{


setLoading(false);


}


}







async function changeStatus(id,status){



try{


await updateLeadStatus(

id,

status

);



setLeads(

leads.map(

lead=>{


if(lead.id===id){

return{

...lead,

status

}

}


return lead;


})

);



}


catch(error){


alert(
"Status update failed"
);


}



}







async function removeLead(id){


try{


await deleteLead(id);



setLeads(

leads.filter(

lead=>lead.id!==id

)

);


}


catch(error){


alert(
"Delete failed"
);


}


}







function exportCSV(){


const headers=[

"Name",

"Email",

"Phone",

"Message",

"Status"

];



const rows=leads.map(lead=>[

lead.name,

lead.email,

lead.phone,

lead.message,

lead.status

]);



let csv=[

headers,

...rows

]

.map(row=>row.join(","))

.join("\n");



const blob=new Blob(

[csv],

{
type:"text/csv"
}

);



const url=URL.createObjectURL(blob);



const link=document.createElement("a");

link.href=url;

link.download="leads.csv";

link.click();


}







return(

<div className="admin-container">


<Sidebar/>


<div className="admin-main">


<Topbar/>



<div className="admin-content">


<div className="d-flex justify-content-between mb-4">


<h2>

Contact Inquiries

</h2>


<button

className="btn btn-success"

onClick={exportCSV}

>

Export CSV

</button>


</div>







<div className="card p-4">



{

loading &&

<p>

Loading inquiries...

</p>

}




{

error &&

<p className="text-danger">

{error}

</p>

}







<div className="table-responsive">


<table className="table table-hover">


<thead>


<tr>

<th>Name</th>

<th>Email</th>

<th>Phone</th>

<th>Message</th>

<th>Status</th>

<th>Action</th>

</tr>


</thead>





<tbody>


{

leads.map((lead)=>(



<tr key={lead.id}>


<td>

{lead.name}

</td>


<td>

{lead.email}

</td>



<td>

{lead.phone}

</td>



<td>

{lead.message}

</td>




<td>


<select

className="form-select"

value={lead.status}

onChange={(e)=>

changeStatus(

lead.id,

e.target.value

)

}


>


<option>
New
</option>


<option>
In Progress
</option>


<option>
Resolved
</option>


<option>
Spam
</option>


</select>


</td>





<td>


<button

className="btn btn-danger btn-sm"

onClick={()=>removeLead(lead.id)}

>

Delete

</button>


</td>


</tr>


))


}



</tbody>


</table>


</div>


</div>


</div>


</div>


</div>


)

}


export default LeadsManagement;