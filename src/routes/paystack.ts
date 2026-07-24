import paystackController from "../controller/paystack"
import express from "express"
const paystackRoute= express.Router()


paystackRoute.post('/initialize', paystackController.initializePayment)
paystackRoute.get('/verify', paystackController.verifyPayment)

export default paystackRoute