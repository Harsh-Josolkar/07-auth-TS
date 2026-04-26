import http from 'node:http'
import { createExpressApplication } from './app/index.js'
async function main(){
  try{
    const server = http.createServer(createExpressApplication())
    const PORT:number = Number(process.env.PORT) || 8080

    server.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}/`)
    })

  }catch(error){
    console.log("Error", error)
  }
}

main()
