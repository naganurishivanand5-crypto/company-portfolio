function EmptyState({title="No Data Found",message="Try adding new records"}){

return(

<div className="text-center p-5">

<h4>{title}</h4>
<p className="text-muted">{message}</p>

</div>

)

}

export default EmptyState;