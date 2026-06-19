import {useState} from "react";

import {useNavigate} from "react-router-dom";

import {useAuth} from "../../context/AuthContext";



function Login(){


const [email,setEmail]=useState("");

const [password,setPassword]=useState("");



const {login}=useAuth();


const navigate=useNavigate();





function handleLogin(e){

e.preventDefault();



const success=login(email,password);



if(success){

navigate("/admin/dashboard");

}

else{

alert("Invalid Login");

}


}



return(

<div className="container mt-5">


<div className="card p-4 mx-auto"

style={{maxWidth:"400px"}}

>


<h3 className="text-center mb-4">

Admin Login

</h3>



<form onSubmit={handleLogin}>


<input

className="form-control mb-3"

placeholder="Email"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>



<input

className="form-control mb-3"

type="password"

placeholder="Password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>



<button

className="btn btn-primary w-100"

>

Login

</button>



</form>


</div>


</div>

)

}


export default Login;