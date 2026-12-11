import { Navigate, Route, Routes } from 'react-router-dom'
import ModeloDourado from './pages/ModeloDourado'
import Presentes from './pages/Presentes'

const Rotas = () => (
  <Routes>
    <Route path="/" element={<ModeloDourado />} />
    <Route path="/presentes" element={<Presentes />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
)

export default Rotas
