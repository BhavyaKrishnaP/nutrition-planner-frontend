import {serverURL} from "./serverURL"
import {commonAPI} from "./commonAPI"

// Add new meal to json-server : post
export const addMealAPI = async(meal)=>{
    return await commonAPI("post",`${serverURL}/meals`,meal)
}

// fetch all meals from json-server : get
export const getMealsAPI = async()=>{
    return await commonAPI("get",`${serverURL}/meals`,"")
}

// remove meal by id : delete
export const deleteMealAPI = async(id)=>{
    return await commonAPI("delete",`${serverURL}/meals/${id}`,{})
}

// edit meal : put
export const updateMealAPI = async(id,updateMeal)=>{
    return await commonAPI("put",`${serverURL}/meals/${id}`,updateMeal)
}