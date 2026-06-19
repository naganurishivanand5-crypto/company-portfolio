function GalleryCard({item}){


return(

<div className="col-lg-4 col-md-6 mb-4">


<div className="gallery-card">


<div className="gallery-image">


<img

src={item.image}

alt={item.title}

/>


<div className="gallery-overlay">


<span>

View

</span>


</div>


</div>



<div className="gallery-content">


<h3>

{item.title}

</h3>


<p>

{item.category}

</p>


</div>



</div>


</div>

)

}


export default GalleryCard;