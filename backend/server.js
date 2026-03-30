const express = require('express')

const app = express()

const cors = require('cors')
const { db } = require('./db/db')

app.use(cors())


app.get('/movies', async (req, res) => {
    try {
        const data = await db()
        // console.log(data);
        res.json(data)

    } catch (error) {
        console.log(error);

    }

})


app.listen(5000, () => { console.log("server running"); })


