
const express = require('express')

const cors = require('cors')

const Song = require('./models/songs')

const app = express()
app.use(cors())

app.use(express.json())


const router = express.Router()


router.post('/songs', async (req, res) => {
    try {
        const song = new Song(req.body)
        await song.save()
        res.status(201).send(song)
    } catch (error) {
        res.status(400).send(error)
    }
})   

app.use('/api', router)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => console.log(`Listening on port ${PORT}`))

