function StatCard({title,value,icon,color}){

return(

<div className="card p-3">

<div className="d-flex justify-content-between align-items-center">

<div>

<h6 className="text-muted">{title}</h6>

<h3>{value}</h3>

</div>

<div style={{fontSize:"28px",color:color}}>
{icon}
</div>

</div>

</div>

)

}

export default StatCard;