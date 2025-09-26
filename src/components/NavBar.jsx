import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <div className="nav">
      <h2>Escola + Cadastros</h2>
      <div style={{ display: 'flex', gap: 12 }}>
        <Link to="/">Início</Link>
        <Link to="/alunos/novo">Novo Aluno</Link>
        <Link to="/professores/novo">Novo Professor</Link>
        <Link to="/disciplinas/novo">Nova Disciplina</Link>
        <Link to="/notas/novo">Nova Nota</Link>
      </div>
    </div>
  );
}