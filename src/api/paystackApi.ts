// import { config } from "dotenv";
import config from "../../config/config";
import BaseApi from "./baseAPi";

export interface initializePaymentProps {

    email: string;
    amount: number;
    callback_url?: string;
    metadata?: {
        amount: string;
        email: string;
        name: string
    }
}
export interface initializePaymentResponseProps {
    status: boolean;
    message: string;
    data: {
        authorization_url: string;
        access_code: string;
        reference: string;
    }
}

export interface initializeResponse {
    authorizationUrl: string;
        accessCode: string;
        reference: string;

}
export interface VerifyPaymentResponse{
    status: boolean;
    message: string;
    data: {
        amount: number;
        reference: string;
        metadata: {
            email: string;
            name: string;
            amount: number
        }
    }
}

class PaystackApi extends BaseApi{
    requestInit = {
        headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${config.paystackSecret}`
        }
    }
    constructor(){
        super(config.paystackBaseUrl as string)
    }

    initializePayment = async(paymentDetails: initializePaymentProps) => {
        const response = await this.post<initializePaymentProps>("/transaction/initialize", paymentDetails, undefined, this.requestInit)
        return response.data

    }


    verifypayment = (paymentReference: string) => this.get<VerifyPaymentResponse>(`/transaction/verify/${paymentReference}`)
}

const paystackApi = new PaystackApi()
export default paystackApi