import axios from "axios"

// because some code repeated below we can also use a global variable
/*
    const api = axios.create({
        baseURL: "http://localhost:3000",
        withCredentials: true
    })
*/

export async function register({username, email, password}){
    try{
        const response = await axios.post("http://localhost:3000/api/auth/register",{
            username, email, password
        },{
            withCredentials:true
        })

        return response.data;
    }catch(err){
        console.log(err);
    }
}


export async function login({email, password}){
    try{
        const response = await axios.post("http://localhost:3000/api/auth/login",{
            email, password
        },{
            withCredentials:true
        })

        return response.data
    }catch(err){
        console.log(err);
    }
}


export async function logout(){
    try{
        const response = await axios.get("http://localhost:3000/api/auth/logout",{withCredentials:true})

        return response.data;
    }catch(err){
        console.log(err);
    }
}


export async function getMe() {
    try {
        const response = await axios.get("http://localhost:3000/api/auth/get-me",{
            withCredentials:true
        })

        return response.data;
    } catch (error) {
        console.log(error)
    }
}