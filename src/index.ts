
import bodyParser from "body-parser";
import express, { Application, NextFunction, Request, Response } from "express";
import { ApiError, NotFoundError } from "./utils/ApiError";
import { StatusCodes } from "http-status-codes";
import { ErrorHandler } from "./middlewares/ErrorHandle";
import config from '../config/config'
import connection from "./utils/database";
import router from "./routes";
import paystackRoute from "./routes/paystack";
const app: Application = express();

// Middleware for parsing request bodies
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Example route that throws an ApiError
app.get("/", (req: Request, res: Response) => {
    res.status(StatusCodes.OK).json({
        message: "hello world"
    })
    // next(new ApiError(400, "User not found")); // Pass the error to the error handler
});



// app.use("/api", router)
app.use("/paystack", paystackRoute)
app.use(ErrorHandler.handle);

const PORT = config.appPort
// Middleware to handle NotFoundError for invalid routes
app.use((req: Request) => {
    throw new NotFoundError(req.path); // Pass the error to the error handler
});
// Start the server


function listRoutes() {
    const routes = app._router.stack
      .filter((layer: any) => layer.route) // Take only routes, not middleware
      .map((layer: any) => ({
        method: Object.keys(layer.route.methods)[0].toUpperCase(),
        path: layer.route.path,
      }));
    console.log(routes, "hey");
  }
  
  // Call this function to list all routes
  listRoutes();
  


const startServer = async () => {
    try{
     await  connection.sync()
     app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
    
    }catch(error){
        console.error(`Error occured ${error}`)
    }
}

startServer()

