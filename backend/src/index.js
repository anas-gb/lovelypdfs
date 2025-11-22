const express = require('express')
const cors = require('cors')
const tools = require('./routes/tools')

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/tools', tools)

const port = process.env.PORT || 4000
app.listen(port, ()=> console.log(`LovelyPDFs backend listening on ${port}`))
