import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from '../sysSevervendas/src/routes/authRoutes.js';
import ClientesRoutes from './src/routes/clientesRoutes.js';

const app = express();

app.use(express.json());
app.use(cors());

// Registra as rotas
app.use('/api', authRoutes);
app.use('/api', ClientesRoutes);

const PORTA = process.env.PORTA || 3000; 

app.listen(PORTA, () => {
    console.log(`Servidor rodando na porta ${PORTA} com ambiente seguro!`);
});