import { useState } from 'react'
import { api } from '../api'
import { useNavigate } from 'react-router-dom'

export default function DisciplinaForm() {
  const nav = useNavigate()
  const [form, setForm] = useState({ nome: '' })
  function onChange(e) {setForm((f) => ({ ...f, [e.target.name]: e.target.value }))}
  async function onSubmit(e) { e.preventDefault(); await api.post('/disciplinas', form); nav('/') }

  return (
    <div className="card">
      <h3>Nova Disciplina</h3>
      <form onSubmit={onSubmit}>
        <label className="label">Nome</label>
        <input className="input" name="nome" value={form.nome} onChange={onChange} required/>

        <div style={{ marginTop: 12 }}>
          <button className="btn">Salvar</button>
        </div>
      </form>
    </div>
  )
}
