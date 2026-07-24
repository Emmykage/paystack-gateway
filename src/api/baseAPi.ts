import { BadRequest } from "../utils/ApiError";
import { StatusCodes } from "http-status-codes";

class BaseApi {
    baseUrl: string;
    constructor(url: string){
        this.baseUrl = url
    }

 

    fetch = async(url: string, body?: any, args?: Record<string, any>, requestInit?: RequestInit) =>{


        try {
            const urlObject  = new URL(url, this.baseUrl)
            if(args){
                urlObject.search = new URLSearchParams(args).toString()
            }
            const requestOptions = {...requestInit, body};
            console.log(requestOptions, "request options", urlObject.search, "show")
            const response = await fetch(urlObject.toString(), requestOptions)

            if(!response.ok){
                const errorMessage = await response.text()
                throw new BadRequest(errorMessage)

            }

            if(response.status === StatusCodes.NO_CONTENT){

                return
            }
            return response.json()
            
        } catch (e: any) {
            console.log("thrown error")
            throw new BadRequest(e.message)
            
        }
    }

    get = <T>(
        url: string, 
        args?: Record<string, any>, 
        requestInit?: RequestInit
    ): Promise<any> =>{
       return this.fetch(url, undefined, args, {...requestInit, method: "GET"});
    }

    post = <T>(url: string, 
        body?: Record<string, any>, 
        args?: Record<string, any>, 
        requestInit?: RequestInit
    ): Promise<any>=>{
        const bodyString = body ? JSON.stringify(body) : undefined
        return this.fetch(url, bodyString, args, {
            ...requestInit, method: "POST"} ) 
    }


}

export default BaseApi