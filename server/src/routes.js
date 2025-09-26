import { Router } from 'express';
import { pool } from './db.js';

const router = Router();

async function query(sql, params = []) {
  const [rows] = await pool.query(sql, params);
  return rows;
}

// ALUNOS CRUD
router.get('/alunos', async (req, res) => {
  const rows = await query('SELECT * FROM alunos ORDER BY nome');
  res.json(rows);
});

router.post('/alunos', async (req, res) => {
  const { nome, email } = req.body;
  if (!nome || !email) return res.status(400).json({ error: 'nome e email são obrigatórios' });
  const result = await query('INSERT INTO alunos (nome, email) VALUES (?, ?)', [nome, email]);
  res.status(201).json({ id: result.insertId, nome, email });
});

router.put('/alunos/:id', async (req, res) => {
  const { id } = req.params; const { nome, email } = req.body;
  await query('UPDATE alunos SET nome=?, email=? WHERE id=?', [nome, email, id]);
  res.json({ id: Number(id), nome, email });
});

router.delete('/alunos/:id', async (req, res) => {
  const { id } = req.params;
  await query('DELETE FROM alunos WHERE id=?', [id]);
  res.json({ ok: true });
});

// PROFESSORES CRUD
router.get('/professores', async (req, res) => {
  const rows = await query('SELECT * FROM professores ORDER BY nome');
  res.json(rows);
});

router.post('/professores', async (req, res) => {
  const { nome, email } = req.body;
  if (!nome || !email) return res.status(400).json({ error: 'nome e email são obrigatórios' });
  const result = await query('INSERT INTO professores (nome, email) VALUES (?, ?)', [nome, email]);
  res.status(201).json({ id: result.insertId, nome, email });
});

router.put('/professores/:id', async (req, res) => {
  const { id } = req.params; const { nome, email } = req.body;
  await query('UPDATE professores SET nome=?, email=? WHERE id=?', [nome, email, id]);
  res.json({ id: Number(id), nome, email });
});

router.delete('/professores/:id', async (req, res) => {
  const { id } = req.params;
  await query('DELETE FROM professores WHERE id=?', [id]);
  res.json({ ok: true });
});

// DISCIPLINAS CRUD
router.get('/disciplinas', async (req, res) => {
  const rows = await query('SELECT * FROM disciplinas ORDER BY nome');
  res.json(rows);
});

router.post('/disciplinas', async (req, res) => {
  const { nome } = req.body;
  if (!nome) return res.status(400).json({ error: 'nome é obrigatório' });
  const result = await query('INSERT INTO disciplinas (nome) VALUES (?)', [nome]);
  res.status(201).json({ id: result.insertId, nome });
});

router.put('/disciplinas/:id', async (req, res) => {
  const { id } = req.params; const { nome } = req.body;
  await query('UPDATE disciplinas SET nome=? WHERE id=?', [nome, id]);
  res.json({ id: Number(id), nome });
});

router.delete('/disciplinas/:id', async (req, res) => {
  const { id } = req.params;
  await query('DELETE FROM disciplinas WHERE id=?', [id]);
  res.json({ ok: true });
});

// NOTAS CRUD + listagem com JOIN
router.get('/notas', async (req, res) => {
  const rows = await query(`
    SELECT n.id, n.nota, n.data_avaliacao, n.observacoes,
           a.id AS aluno_id, a.nome AS aluno_nome,
           d.id AS disciplina_id, d.nome AS disciplina_nome,
           p.id AS professor_id, p.nome AS professor_nome
    FROM notas n
    JOIN alunos a ON a.id = n.aluno_id
    JOIN disciplinas d ON d.id = n.disciplina_id
    JOIN professores p ON p.id = n.professor_id
    ORDER BY n.data_avaliacao DESC, a.nome
  `);
  res.json(rows);
});

router.post('/notas', async (req, res) => {
  const { aluno_id, disciplina_id, professor_id, nota, data_avaliacao, observacoes } = req.body;
  if (!aluno_id || !disciplina_id || !professor_id || nota == null) {
    return res.status(400).json({ error: 'aluno_id, disciplina_id, professor_id e nota são obrigatórios' });
  }
  const result = await query(
    'INSERT INTO notas (aluno_id, disciplina_id, professor_id, nota, data_avaliacao, observacoes) VALUES (?,?,?,?,?,?)',
    [aluno_id, disciplina_id, professor_id, nota, data_avaliacao || null, observacoes || null]
  );
  res.status(201).json({ id: result.insertId });
});

router.put('/notas/:id', async (req, res) => {
  const { id } = req.params;
  const { aluno_id, disciplina_id, professor_id, nota, data_avaliacao, observacoes } = req.body;
  await query(
    'UPDATE notas SET aluno_id=?, disciplina_id=?, professor_id=?, nota=?, data_avaliacao=?, observacoes=? WHERE id=?',
    [aluno_id, disciplina_id, professor_id, nota, data_avaliacao || null, observacoes || null, id]
  );
  res.json({ ok: true });
});

router.delete('/notas/:id', async (req, res) => {
  const { id } = req.params;
  await query('DELETE FROM notas WHERE id=?', [id]);
  res.json({ ok: true });
});

export default router;