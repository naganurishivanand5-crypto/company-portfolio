function PageHero({title,subtitle}){

return(

<div className="text-center mb-5">

<h1 className="fw-bold">{title}</h1>

<p className="text-muted">{subtitle}</p>

</div>

)

}

export default PageHero;