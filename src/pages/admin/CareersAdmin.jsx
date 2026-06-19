import {
useEffect,
useState
} from "react";


import Sidebar from "../../components/admin/Sidebar";
import Topbar from "../../components/admin/Topbar";


import {

getApplications,

updateApplicationStatus,

deleteApplication

} from "../../api/careerApi";





function CareersAdmin(){



const [applications,setApplications]=useState([]);

const [loading,setLoading]=useState(true);

const [error,setError]=useState("");






useEffect(()=>{

loadApplications();

},[]);







async function loadApplications(){


try{


setLoading(true);



const response=

await getApplications();



setApplications(

response.data

);



}

catch(error){


setError(

"Unable to load applications"

);


}

finally{


setLoading(false);


}


}







async function changeStatus(id,status){


try{


await updateApplicationStatus(

id,

status

);



setApplications(

applications.map(

item=>{


if(item.id===id){


return{

...item,

status

};


}


return item;


})

);



}


catch(error){


alert(

"Status update failed"

);


}


}






async function removeApplication(id){


try{


await deleteApplication(id);



setApplications(

applications.filter(

item=>item.id!==id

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

Career Applications

</h2>






<div className="card p-4">



{

loading &&

<p>

Loading applications...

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

<th>
Name
</th>


<th>
Email
</th>


<th>
Position
</th>


<th>
Resume
</th>


<th>
Status
</th>


<th>
Action
</th>


</tr>


</thead>






<tbody>


{

applications.map(

(app)=>(


<tr key={app.id}>


<td>

{app.name}

</td>


<td>

{app.email}

</td>


<td>

{app.position}

</td>



<td>


<a

href={app.resume}

target="_blank"

rel="noreferrer"

className="btn btn-primary btn-sm"

>

View Resume

</a>


</td>




<td>


<select

className="form-select"


value={app.status}


onChange={(e)=>

changeStatus(

app.id,

e.target.value

)

}


>


<option>

Applied

</option>


<option>

Reviewing

</option>


<option>

Shortlisted

</option>


<option>

Rejected

</option>


<option>

Selected

</option>



</select>



</td>






<td>


<button

className="btn btn-danger btn-sm"

onClick={()=>removeApplication(app.id)}

>

Delete

</button>


</td>



</tr>


)

)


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


export default CareersAdmin;