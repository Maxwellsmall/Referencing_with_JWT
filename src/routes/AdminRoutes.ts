import express, {Router} from "express"
import { getOne, getAllBooks } from "../controller/AdminController";


export const AdminRouter: Router = express.Router()

AdminRouter.get("/getOne/:id", getOne)
AdminRouter.get("/getAllBooks", getAllBooks)
// AdminRouter.post("/updateBook/:id", updateBook)
