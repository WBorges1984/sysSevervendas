import UsuarioModel from '../models/usuarioModel.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const AuthController = {
    login: async (req, res) => {
        const { username, senha } = req.body; 

        try {
            const valaidaBanco = await UsuarioModel.validaBanco(username);
            if (!valaidaBanco) {
                return res.status(401).json({ erro: 'Empresa Inativa ou Inexistente' });
            }

            const usuario = await UsuarioModel.buscarPorUsuario(username);
            if (!usuario) {
                return res.status(401).json({ erro: 'Usuário incorreto.' });
            }

            const senhaValida = await bcrypt.compare(senha, usuario.senha);

            console.log(usuario.senha, 'Senha válida:', senhaValida); // Adicione este log para verificar o resultado da comparação de senha
            if (!senhaValida) {
                return res.status(401).json({ erro: 'Usuário ou senha incorretos.' });
            }

            // Mudança AQUI: usando o process.env.JWT_SECRET
            const token = jwt.sign(
                { id: usuario.id, nome: usuario.nome, perfil: usuario.perfil },
                process.env.JWT_SECRET, 
                { expiresIn: '8h' }
            );

            res.json({ token, perfil: usuario.perfil });

        } catch (error) {
            console.error(error);
            res.status(500).json({ erro: 'Erro interno no servidor.' });
        }
    }
};

export default AuthController;