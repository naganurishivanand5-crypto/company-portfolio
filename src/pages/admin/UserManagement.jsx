import {useState} from "react";

import Sidebar from "../../components/admin/Sidebar";
import Topbar from "../../components/admin/Topbar";


function UserManagement(){


const [users,setUsers]=useState([


{
id:1,
name:"Admin User",
email:"admin@company.com",
role:"Admin",
status:"Active"
},


{
id:2,
name:"Super Admin",
email:"superadmin@company.com",
role:"Super Admin",
status:"Active"
}


]);



const [form,setForm]=useState({

name:"",
email:"",
role:"Admin"

});




function handleChange(e){

setForm({

...form,

[e.target.name]:e.target.value

});

}




function addUser(){


if(!form.name || !form.email)
return;



setUsers([

...users,

{
id:Date.now(),
...form,
status:"Active"
}

]);



setForm({

name:"",
email:"",
role:"Admin"

});


}




function deleteUser(id){


setUsers(

users.filter(

(user)=>user.id!==id

)

);


}




function changeStatus(id){


setUsers(

users.map((user)=>{


if(user.id===id){

return{

...user,

status:user.status==="Active"
?
"Inactive"
:
"Active"

}

}


return user;


})

);


}





return(


<div className="admin-container">


<Sidebar/>


<div className="admin-main">


<Topbar/>



<div className="admin-content">


<h2 className="mb-4">

User & Role Management

</h2>





{/* CREATE USER */}


<div className="card p-4 mb-4">


<h5>
Create Staff Account
</h5>



<input

className="form-control mb-3"

name="name"

placeholder="User Name"

value={form.name}

onChange={handleChange}

/>



<input

className="form-control mb-3"

name="email"

placeholder="Email Address"

value={form.email}

onChange={handleChange}

/>





<select

className="form-select mb-3"

name="role"

value={form.role}

onChange={handleChange}

>


<option>
Admin
</option>


<option>
Super Admin
</option>


</select>




<button

className="btn btn-primary"

onClick={addUser}

>

Create User

</button>



</div>







{/* USER TABLE */}



<div className="table-responsive">


<table className="table table-hover">


<thead>

<tr>

<th>Name</th>

<th>Email</th>

<th>Role</th>

<th>Status</th>

<th>Actions</th>

</tr>

</thead>



<tbody>


{

users.map((user)=>(


<tr key={user.id}>


<td>
{user.name}
</td>


<td>
{user.email}
</td>


<td>

<span className="badge bg-dark">

{user.role}

</span>

</td>



<td>

<span

className={
user.status==="Active"
?
"badge bg-success"
:
"badge bg-secondary"
}

>

{user.status}

</span>


</td>




<td>


<button

className="btn btn-warning btn-sm me-2"

onClick={()=>changeStatus(user.id)}

>

Toggle

</button>




<button

className="btn btn-danger btn-sm"

onClick={()=>deleteUser(user.id)}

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


)


}


export default UserManagement;