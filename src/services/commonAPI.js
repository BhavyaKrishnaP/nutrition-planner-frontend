import axios from "axios"

export const commonAPI = async(httpMethod, url,  data)=>{
    const reqConfig = {method: httpMethod, url,  data}
    return await axios(reqConfig)
}