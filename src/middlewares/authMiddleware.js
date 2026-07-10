// middlewares/authMiddleware.js
import jwt from 'jsonwebtoken';

export const verificarToken = (req, res, next) => {
    // 1. Pega o token enviado no cabeçalho da requisição
    const authHeader = req.headers['authorization'];
    
    // 2. Se não enviou o cabeçalho, barra o acesso
    if (!authHeader) {
        return res.status(401).json({ erro: 'Acesso negado. Token não fornecido.' });
    }

    // 3. O padrão é enviar "Bearer TOKEN_AQUI", então dividimos a string para pegar só o token
    const token = authHeader.split(' ')[1];
    if (!token) {
        return res.status(401).json({ erro: 'Acesso negado. Formato de token inválido.' });
    }

    try {
        // 4. Verifica se o token é válido usando a chave secreta
        const decodificado = jwt.verify(token, process.env.JWT_SECRET);
        
        // 5. Injeta os dados do usuário (id, nome, perfil) dentro da requisição
        // Isso é ótimo para você saber qual usuário está fazendo a ação no Controller
        req.usuario = decodificado;
        
        // 6. Tudo certo! Permite que a requisição vá para o ClientesController
        next(); 
    } catch (erro) {
        return res.status(403).json({ erro: 'Token inválido ou expirado. Faça login novamente.' });
    }
};