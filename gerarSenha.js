import bcrypt from 'bcrypt';

async function gerar() {
    const hash = await bcrypt.hash('123456', 10);
    console.log('Copie este hash e cole no banco de dados:');
    console.log(hash);
}

gerar();