import  express from "express";
import { authRouter } from "./auth/router.js";
import { authenticationMiddleware } from "./middleware/auth.middleware.js";

export function createExpressApplication(){

  const app = express()

  app.use(express.json())
  app.use(authenticationMiddleware())
  app.use('/auth', authRouter)

  app.get('/', (req, res)=>{

    return res.json({ message: "welcome"})

  })

  return app
}
