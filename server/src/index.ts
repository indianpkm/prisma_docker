import app from './app.js'
import dotenv from 'dotenv'
import { prisma } from './lib/prisma.js'
dotenv.config()

app.get('/health', async(req, res) => {
  return res.status(200).json({message: "Health is good."})
})

app.get('/users', async (req, res) => {
  try {
    const users = await prisma.user.findMany()
    res.json(users)
  } catch (error) {
    console.log(error)
    res.status(500).json({ error: 'Failed to fetch users' })
  }
})

app.post('/users', async (req, res) => {
  try {
    const { email, name } = req.body

    if (!email || !name) {
      return res.status(400).json({ error: 'Email and name required' })
    }

    const user = await prisma.user.create({
      data: { email, name }
    })

    res.json(user)
  } catch (error) {
    console.log('Add user error -- ', error)
    res.status(500).json({ error: 'Failed to create user' })
  }
})


app.listen(5000, () => console.log('Server running on http://localhost:5000'))