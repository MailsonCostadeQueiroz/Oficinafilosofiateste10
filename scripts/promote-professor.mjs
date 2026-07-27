import mysql from 'mysql2/promise';
import { eq } from 'drizzle-orm';

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('DATABASE_URL não configurada');
  process.exit(1);
}

async function promoteProfessor() {
  const connection = await mysql.createConnection(DATABASE_URL);

  const professorEmail = 'lh.polidorio@gmail.com';
  const professorName = 'Lucas Henrique S Polidório';

  try {
    // Buscar usuário pelo email
    const [users] = await connection.query(
      'SELECT id FROM users WHERE email = ?',
      [professorEmail]
    );

    if (!users || users.length === 0) {
      console.error(`Usuário com email ${professorEmail} não encontrado`);
      console.log('Por favor, faça login primeiro na plataforma para criar a conta');
      process.exit(1);
    }

    const userId = users[0].id;

    // Atualizar role do usuário para professor
    await connection.query(
      'UPDATE users SET role = ? WHERE id = ?',
      ['professor', userId]
    );

    console.log(`✓ Usuário ${professorEmail} promovido a professor`);

    // Criar registro na tabela de professores
    await connection.query(
      'INSERT INTO professors (userId, professorName, professorEmail, bio) VALUES (?, ?, ?, ?)',
      [userId, professorName, professorEmail, 'Professor da Oficina Interativa de Filosofia - Metodologia Silvio Gallo']
    );

    console.log(`✓ Registro de professor criado com sucesso`);
    console.log(`\nProfessor: ${professorName}`);
    console.log(`Email: ${professorEmail}`);
    console.log(`Role: professor`);

    process.exit(0);
  } catch (error) {
    console.error('Erro ao promover professor:', error.message);
    process.exit(1);
  } finally {
    await connection.end();
  }
}

promoteProfessor();
