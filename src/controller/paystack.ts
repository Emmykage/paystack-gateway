import { StatusCodes } from "http-status-codes";
import paystackApi, { initializePaymentProps } from "../api/paystackApi";
import { asyncWrapper } from "../utils/asyncWrapper";
import { Response, Request } from "express";
import { BadRequest } from "../utils/ApiError";
import { Donation } from "../models/Donation";

class PaystackController {
initializePayment = asyncWrapper(async (req: Request, res: Response) => {
    console.log("first")
    const {amount, email, callbackUrl, name} = req.body;

    console.log(req.body)


    const paymentDetails: initializePaymentProps = {
        amount, email, callback_url: callbackUrl, metadata: {
            amount, email, name
        }
    }

    const data = await paystackApi.initializePayment(paymentDetails)

    console.log(data)


    return res.status(StatusCodes.OK).send({
        message: "Payment initiated successfully",
        data
    })
})

verifyPayment = asyncWrapper(async(req: Request, res: Response) => {
    if(!req.query.reference){
        throw new BadRequest("missing transaction")
    }
    const {data: {
        metadata: {
            email, amount, name
        },
        reference: paymentReference,
        status: transactionStatus
    }} = await paystackApi.verifypayment(req.query.reference as string)

    if(transactionStatus !== "success"){
        throw new BadRequest(`Transaction: ${transactionStatus}`)
    }
    const [donation] = await Donation.findOrCreate({
        where: {paymentReference},
        defaults: {amount, email,name, paymentReference}
    })

    return res.status(StatusCodes.OK).send({
        message: "Payment verified",
        data: donation
    })
})
}

const paystackController = new PaystackController()

export default paystackController