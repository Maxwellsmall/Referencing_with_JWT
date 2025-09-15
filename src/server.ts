import express, { Express } from "express";
import cors from "cors"
import { ConnectedDB } from "./config/Database";
// import { bookRouter,  } from "./routes/BookRoutes";
import { userRouter,  } from "./routes/UserRoutes";

const app:Express = express();;
const port = process.env.PORT
app.use(express.json())
ConnectedDB()
app.use(cors())


app.use("/api", userRouter)
// app.use("/api", bookRouter)


app.listen(port, () => {
  console.log(`our port is here http://localhost:${port}`)
})