let express  = require('express')
const { registrationController } = require('./controllers/authController')
let app = express()

app.use(express.json())

app.post('/registration', registrationController)

app.listen(8000, ()=>{
    console.log("Server Running")
})








// let express  = require('express')
// const { registrationController } = require('./controllers/authController')
// let app = express()

// app.use(express.json())

// app.post('/registration', registrationController)

// app.listen(8000, (err)=>{
//     if (err) {
//         console.log("Server not running")
//     } else {
//         console.log("Server Running")
//     }
// })










// let express  = require('express')
// const { registrationController } = require('./controllers/authController')
// let app = express()

// app.use(express.json())

// app.post('/registration', registrationController)

// let server = app.listen(8000, ()=>{
//     console.log("Server Running")
// })

// server.on ('error', (err)=>{
//     console.log("server Not Running")
// })








