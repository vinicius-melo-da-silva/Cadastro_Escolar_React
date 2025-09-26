import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App';
import './style.css';
import Dashboard from './pages/Dashboard';
import AlunoForm from './pages/AlunoForm';
import ProfessorForm from './pages/ProfessorForm';
import DisciplinaForm from './pages/DisciplinaForm';
import NotaForm from './pages/NotaForm';

const router = createBrowserRouter([
  { path: '/', element: <App />, children: [
      { index: true, element: <Dashboard /> },
      { path: 'alunos/novo', element: <AlunoForm /> },
      { path: 'professores/novo', element: <ProfessorForm /> },
      { path: 'disciplinas/novo', element: <DisciplinaForm /> },
      { path: 'notas/novo', element: <NotaForm /> },
    ]}
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)