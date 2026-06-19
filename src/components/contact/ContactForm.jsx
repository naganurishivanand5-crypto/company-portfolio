import {useState} from "react";


function ContactForm(){


const [formData,setFormData]=useState({

name:"",
email:"",
phone:"",
message:""

});


const [submitted,setSubmitted]=useState(false);



function handleChange(e){

setFormData({

...formData,

[e.target.name]:e.target.value

});

}




function handleSubmit(e){

e.preventDefault();


setSubmitted(true);


console.log(formData);


}



return(

<>


<form 
className="contact-form"
onSubmit={handleSubmit}
>


<input

type="text"

name="name"

className="form-control mb-3"

placeholder="Your Name"

value={formData.name}

onChange={handleChange}

required

/>




<input

type="email"

name="email"

className="form-control mb-3"

placeholder="Email Address"

value={formData.email}

onChange={handleChange}

required

/>





<input

type="tel"

name="phone"

className="form-control mb-3"

placeholder="Phone Number"

pattern="[0-9]{10}"

value={formData.phone}

onChange={handleChange}

required

/>





<textarea

name="message"

className="form-control mb-3"

rows="5"

placeholder="Your Message"

value={formData.message}

onChange={handleChange}

required

>

</textarea>





{/* Spam protection placeholder */}

<input

type="hidden"

name="spam_check"

value="human"

/>





<button

className="btn btn-primary"

type="submit"

>

Send Inquiry

</button>



{

submitted &&

<p className="text-success mt-3">

Your inquiry has been submitted successfully.

</p>

}



</form>


</>

)

}


export default ContactForm;