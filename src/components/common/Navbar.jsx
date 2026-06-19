import {Link} from "react-router-dom";


function Navbar(){

return(

<nav className="navbar navbar-expand-lg navbar-dark bg-dark">


<div className="container">


<Link 
className="navbar-brand"
to="/"
>
CompanyName
</Link>



<button
className="navbar-toggler"
type="button"
data-bs-toggle="collapse"
data-bs-target="#navbarMenu"
>

<span className="navbar-toggler-icon"></span>

</button>




<div 
className="collapse navbar-collapse"
id="navbarMenu"
>


<ul className="navbar-nav ms-auto">


<li className="nav-item">

<Link 
className="nav-link"
to="/"
>
Home
</Link>

</li>



<li className="nav-item">

<Link 
className="nav-link"
to="/about"
>
About
</Link>

</li>



<li className="nav-item">

<Link 
className="nav-link"
to="/team"
>
Team
</Link>

</li>



<li className="nav-item">

<Link 
className="nav-link"
to="/testimonials"
>
Testimonials
</Link>

</li>



<li className="nav-item">

<Link 
className="nav-link"
to="/services"
>
Services
</Link>

</li>



<li className="nav-item">

<Link 
className="nav-link"
to="/projects"
>
Projects
</Link>

</li>



<li className="nav-item">

<Link 
className="nav-link"
to="/gallery"
>
Gallery
</Link>

</li>



<li className="nav-item">

<Link 
className="nav-link"
to="/careers"
>
Careers
</Link>

</li>



<li className="nav-item">

<Link 
className="nav-link"
to="/contact"
>
Contact
</Link>

</li>


</ul>

</div>


</div>


</nav>


)

}


export default Navbar;