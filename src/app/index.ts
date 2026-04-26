import  express from "express";


export function createExpressApplication(){

  const app = express()


  app.get('/', (req, res)=>{

    return res.json({ message: "welcome"})

  })

  return app
}
