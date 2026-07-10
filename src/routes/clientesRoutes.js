import express from 'express';
import ClientesController from '../controllers/clientesController.js';
import { verificarToken } from '../middlewares/authMiddleware.js';

const ClientesRoutes = express.Router();

ClientesRoutes.get('/clientes', verificarToken, ClientesController.allClientes);
ClientesRoutes.get('/CLIENTE/:id',verificarToken, ClientesController.idClientes);

export default ClientesRoutes;