import { Route, Routes } from 'react-router-dom'
import { AuthProvider } from './auth/AuthContext'
import { RutaProtegida, SoloInvitados } from './auth/Rutas'
import EnConstruccion from './pages/EnConstruccion/EnConstruccion'
import Login from './pages/Login/Login'

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route
          path="/login"
          element={
            <SoloInvitados>
              <Login />
            </SoloInvitados>
          }
        />

        {/* por ahora, hasta tener el menú lateral */}
        <Route
          path="*"
          element={
            <RutaProtegida>
              <EnConstruccion titulo="Panel principal" />
            </RutaProtegida>
          }
        />
      </Routes>
    </AuthProvider>
  )
}
