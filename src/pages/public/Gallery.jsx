import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

import GalleryCard from "../../components/gallery/GalleryCard";



function Gallery(){



const galleryItems=[


{

title:"Corporate Office Event",

category:"Events",

image:
"https://images.unsplash.com/photo-1516321318423-f06f85e504b3"

},



{

title:"Team Celebration",

category:"Company Culture",

image:
"https://images.unsplash.com/photo-1521737711867-e3b97375f902"

},



{

title:"Product Launch",

category:"Products",

image:
"https://images.unsplash.com/photo-1556761175-b413da4baf72"

},



{

title:"Technology Workshop",

category:"Training",

image:
"https://images.unsplash.com/photo-1552664730-d307ca884978"

},



{

title:"Business Meeting",

category:"Corporate",

image:
"https://images.unsplash.com/photo-1556761175-b413da4baf72"

},



{

title:"Innovation Lab",

category:"Technology",

image:
"https://images.unsplash.com/photo-1518770660439-4636190af475"

}


];



return(

<>


<Navbar/>




<section className="gallery-hero">


<div className="container text-center">


<h1>

Our Gallery

</h1>


<p>

Explore our workplace, events and innovations.

</p>


</div>


</section>






<section className="gallery-section">


<div className="container">



<h2 className="section-title text-center">

Corporate Moments

</h2>



<div className="row mt-5">


{

galleryItems.map((item,index)=>(


<GalleryCard

key={index}

item={item}

/>


))

}



</div>


</div>


</section>






<section className="video-section">


<div className="container text-center">


<h2>

Product Introduction Videos

</h2>


<div className="video-box">


<iframe

title="company-video"

width="100%"

height="400"

src="https://www.youtube.com/embed/dQw4w9WgXcQ"

allowFullScreen

>

</iframe>


</div>


</div>


</section>





<Footer/>


</>

)

}



export default Gallery;