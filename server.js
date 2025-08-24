import express from 'express';
import { PrismaClient } from './generated/prisma/index.js';
import cors from 'cors';

const prisma = new PrismaClient();

const app = express();
app.use(express.json());
app.use(cors())

app.use(express.json());
app.get('/usuarios', async (req, res) => {
     const users = await prisma.user.findMany()
    
    res.status(200).json(users);
})
app.post('/usuarios', async(req, res) => {
    const user = await prisma.user.create({
        data: {
            email: req.body.email,
            name: req.body.name,
            age: req.body.age
        }
    })
    console.log(user)
    res.status(201).json({
        message: 'Usuário criado com sucesso!'
    });
})
app.put('/usuarios/:id', async (req, res) => {
    
    const user = await prisma.user.update({
        where: {
            id: req.params.id
        },
        data: {
            email: req.body.email,
            name: req.body.name,
            age: req.body.age
        }
})
    res.status(200).json({
        message: 'Usuário atualizado com sucesso!'
    });
})
app.delete('/usuarios/:id', async (req, res) => {
    await prisma.user.delete({
        where: {
            id: req.params.id
        }
    })
    res.status(200).json({
        message: 'Usuário deletado com sucesso!'
    });
})
app.listen(3000);
/*
    DataBase: MongoDB
    andradelucasgh
    tddyUVApQXYcSU6l
 */
