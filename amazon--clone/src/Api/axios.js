import axios from "axios";

const axiosInstance=axios.create({
    //local host for firebase
    //baseURL:"http://127.0.0.1:5001/clone-bf68b/us-central1/api"
    //deployed site on render
    baseURL:"https://amazon-clone-bacend-1.onrender.com/"
})

export {axiosInstance} 