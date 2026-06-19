import {createContext,useState,useContext} from "react";


const AuthContext=createContext();



export function AuthProvider({children}){


const [user,setUser]=useState(

JSON.parse(localStorage.getItem("user"))

);



function login(email,password){


/*
Later this will connect with Django JWT API

/api/v1/auth/token/
*/


if(email==="admin@gmail.com" && password==="admin123"){


const userData={

email,
role:"Admin"

};


localStorage.setItem(
"user",
JSON.stringify(userData)
);


setUser(userData);


return true;

}


return false;


}





function logout(){


localStorage.removeItem("user");

setUser(null);


}




return(

<AuthContext.Provider

value={{

user,
login,
logout

}}

>

{children}

</AuthContext.Provider>


)


}



export function useAuth(){

return useContext(AuthContext);

}