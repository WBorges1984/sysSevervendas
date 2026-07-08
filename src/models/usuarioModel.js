import db from '../config/db.js'; 
import dbMaster from '../config/dbMaster.js';

const UsuarioModel = {
    validaBanco: async (username) => {
        const usuario = username.split(".")[0];
        const [linhas] = await dbMaster.execute('SELECT * FROM inquilinos WHERE subdominio = ? AND ativo = TRUE', [usuario]);
        return linhas.length > 0; 
    },

    buscarPorUsuario: async (username) => {
        const [linhas] = await db.execute('SELECT * FROM usuario WHERE nome = ? AND ativo = TRUE', [username]);
        console.log('Resultado:', linhas[0] );
        return linhas[0];
    }


};

export default UsuarioModel;