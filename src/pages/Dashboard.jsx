import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import Tabela from '../components/Tabela'

export default function Dashboard(){
  const [alunos, setAlunos] = useState([])
  const [professores, setProfessores] = useState([])
  const [disciplinas, setDisciplinas] = useState([])
  const [notas, setNotas] = useState([])

  useEffect(()=>{
    Promise.all([
      api.get('/alunos'),
      api.get('/professores'),
      api.get('/disciplinas'),
      api.get('/notas')
    ]).then(([a,p,d,n])=>{
      setAlunos(a.data); setProfessores(p.data); setDisciplinas(d.data); setNotas(n.data);
    }).catch(console.error)
  },[])

  return (
    <div className="grid">
      <div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',margin:'6px 0'}}>
          <h3>Alunos</h3>
          <Link className="btn" to="/alunos/novo">Novo</Link>
        </div>
        <Tabela columns={[{key:'id',label:'ID'},{key:'nome',label:'Nome'},{key:'email',label:'Email'}]} rows={alunos}/>
      </div>

      <div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',margin:'6px 0'}}>
          <h3>Professores</h3>
          <Link className="btn" to="/professores/novo">Novo</Link>
        </div>
        <Tabela columns={[{key:'id',label:'ID'},{key:'nome',label:'Nome'},{key:'email',label:'Email'}]} rows={professores}/>
      </div>

      <div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',margin:'6px 0'}}>
          <h3>Disciplinas</h3>
          <Link className="btn" to="/disciplinas/novo">Nova</Link>
        </div>
        <Tabela columns={[{key:'id',label:'ID'},{key:'nome',label:'Nome'}]} rows={disciplinas}/>
      </div>

      <div style={{gridColumn:'1/-1'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',margin:'6px 0'}}>
          <h3>Notas</h3>
          <Link className="btn" to="/notas/novo">Nova</Link>
        </div>
        <Tabela columns={[
          {key:'id',label:'ID'},
          {key:'aluno_nome',label:'Aluno'},
          {key:'disciplina_nome',label:'Disciplina'},
          {key:'professor_nome',label:'Professor'},
          {key:'nota',label:'Nota'},
          {key:'data_avaliacao',label:'Data'}
        ]} rows={notas}/>
      </div>
    </div>
  )
}
