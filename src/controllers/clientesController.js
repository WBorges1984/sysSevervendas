import ClientesModel from "../models/clientesModel.js";

const ClientesController = {
  allClientes: async (req, res) => {
    try {
      const clientes = await ClientesModel.allClientes();

      if (clientes.length === 0) {
        return res.status(404).json({ message: 'Nenhum cliente encontrado.' });
      }

      return res.status(200).json(clientes);
    } catch (error) {
      console.error(error);
      throw new Error('Erro interno no servidor.');
    }
  },

  idClientes: async (req, res) => {
    try {
      const cliente = await ClientesModel.idClientes(req.params.id);

        if (!cliente) {
        return res.status(404).json({ message: 'Cliente não encontrado.' });
      }

      return res.status(200).json(cliente);
    } catch (error) {
      console.error(error);
      throw new Error('Erro interno no servidor.');
    }
  }
};

export default ClientesController;