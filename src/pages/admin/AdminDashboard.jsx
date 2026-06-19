import Sidebar from "../../components/admin/Sidebar";
import Topbar from "../../components/admin/Topbar";


function AdminDashboard(){


const stats=[

{
title:"Total Projects",
value:"24",
icon:"📁"
},

{
title:"Services",
value:"12",
icon:"⚙️"
},

{
title:"New Leads",
value:"45",
icon:"📩"
},

{
title:"Job Applications",
value:"18",
icon:"👥"
}

];



const activities=[

{
title:"New contact inquiry received",
time:"10 minutes ago"
},

{
title:"New project added",
time:"1 hour ago"
},

{
title:"Team member updated",
time:"3 hours ago"
},

{
title:"Service content modified",
time:"Yesterday"
}

];



return(

<div className="admin-container">


<Sidebar/>


<div className="admin-main">


<Topbar/>



<div className="admin-content">



<h2 className="mb-4">

Admin Dashboard

</h2>





{/* STAT CARDS */}


<div className="row">


{

stats.map((item,index)=>(


<div

className="col-lg-3 col-md-6 mb-4"

key={index}

>


<div className="dashboard-card">


<div className="icon">

{item.icon}

</div>


<div>

<h6>

{item.title}

</h6>


<h2>

{item.value}

</h2>


</div>


</div>


</div>


))


}



</div>







<div className="row">



{/* SYSTEM STATUS */}


<div className="col-lg-5 mb-4">


<div className="card dashboard-box">


<h5>

System Status

</h5>


<hr/>


<p>

🟢 Server Status : Running

</p>


<p>

🟢 Database : Connected

</p>


<p>

🟢 API Services : Active

</p>


<p>

🟢 Security : Enabled

</p>



</div>


</div>






{/* QUICK ACTIONS */}


<div className="col-lg-7 mb-4">


<div className="card dashboard-box">


<h5>

Quick Actions

</h5>


<hr/>


<button className="btn btn-primary me-2">

Add Project

</button>


<button className="btn btn-success me-2">

Add Service

</button>


<button className="btn btn-warning">

View Leads

</button>


</div>


</div>


</div>









{/* ACTIVITY TABLE */}



<div className="card dashboard-box">


<h5>

Recent Activity

</h5>


<hr/>


<div className="table-responsive">


<table className="table">


<thead>

<tr>

<th>
Activity
</th>


<th>
Time
</th>


</tr>

</thead>



<tbody>


{

activities.map((item,index)=>(


<tr key={index}>


<td>

{item.title}

</td>


<td>

{item.time}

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


export default AdminDashboard;