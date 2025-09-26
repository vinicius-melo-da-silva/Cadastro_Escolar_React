import { useEffect, useState } from 'react'
import { api } from '../api'
import { useNavigate } from 'react-router-dom'

export default function NotaForm(){
  const nav = useNavigate()
  const [listas, setListas] = useState({ alunos:[], professores:[], disciplinas:[] })
  const [form, setForm] = useState({ aluno_id:'', professor_id:'', disciplina_id:'', nota:'', data_avaliacao:'', observacoes:'' })

  useEffect(()=>{
    Promise.all([
      api.get('/alunos'), api.get('/professores'), api.get('/disciplinas')
    ]).then(([a,p,d])=> setListas({ alunos:a.data, professores:p.data, disciplinas:d.data }))
      .catch(console.error)
  },[])

  function onChange(e){ setForm(f => ({...f, [e.target.name]: e.target.value})) }

  async function onSubmit(e){
    e.preventDefault()
    await api.post('/notas', {
      ...form,
      aluno_id: Number(form.aluno_id),
      professor_id: Number(form.professor_id),
      disciplina_id: Number(form.disciplina_id),
      nota: Number(form.nota)
    })
    nav('/');
  }

  return (
    <div className="card">
      <h3>Nova Nota</h3>
      <form onSubmit={onSubmit}>
        <div className="form-row">
          <div>
            <label className="label">Aluno</label>
            <select name="aluno_id" value={form.aluno_id} onChange={onChange} required>
              <option value="">Selecione...</option>
              {listas.alunos.map(a => <option key={a.id} value={a.id}>{a.nome}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Professor</label>
            <select name="professor_id" value={form.professor_id} onChange={onChange} required>
              <option value="">Selecione...</option>
              {listas.professores.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div>
            <label className="label">Disciplina</label>
            <select name="disciplina_id" value={form.disciplina_id} onChange={onChange} required>
              <option value="">Selecione...</option>
              {listas.disciplinas.map(d => <option key={d.id} value={d.id}>{d.nome}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Nota</label>
            <input className="input" name="nota" type="number" step="0.01" min="0" max="10" value={form.nota} onChange={onChange} required/>
          </div>
        </div>

        <div className="form-row">
          <div>
            <label className="label">Data da Avaliação</label>
            <input className="input" type="date" name="data_avaliacao" value={form.data_avaliacao} onChange={onChange} />
          </div>
          <div>
            <label className="label">Observações</label>
            <textarea className="input" name="observacoes" rows={1} value={form.observacoes} onChange={onChange} />
          </div>
        </div>

        <div style={{marginTop:12}}>
          <button className="btn">Salvar</button>
        </div>
      </form>
    </div>
  )
}
