import db from '../config/db.js';

const ClientesModel = {
    

    allClientes: async () => {
        const clientes = await db.execute('SELECT * FROM cliente');
        return clientes;
    },

    idClientes: async (id) => {
        const [cliente] = await db.execute('SELECT * FROM cliente WHERE id = ?', [id]  );
        return cliente;
    }

    

};

export default ClientesModel;