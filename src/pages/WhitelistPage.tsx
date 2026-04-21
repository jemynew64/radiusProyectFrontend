import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export const WhitelistPage = () => {
  const [whitelistData, setWhitelistData] = useState([
    { id: 1, usuario: 'j.doe_precision', password: '••••••••••••', fechaCreacion: '12 Oct 2023, 14:30' },
    { id: 2, usuario: 'a.smith_signal', password: '••••••••••••', fechaCreacion: '15 Oct 2023, 09:12' },
    { id: 3, usuario: 'r.chavez_guest', password: '••••••••••••', fechaCreacion: '18 Oct 2023, 16:45' },
  ])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleDownloadTemplate = () => {
    console.log('Descargando plantilla...')
  }

  const handleUploadFile = () => {
    console.log('Abriendo diálogo de carga...')
  }

  const handleDeleteAll = async () => {
    if (window.confirm('¿Estás seguro de que deseas eliminar todos los registros?')) {
      try {
        setLoading(true)
        // TODO: Llamar API para eliminar todos
        setWhitelistData([])
      } catch (err) {
        console.error('Error al eliminar:', err)
      } finally {
        setLoading(false)
      }
    }
  }

  const handleDeleteUser = (id: number) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
      setWhitelistData(whitelistData.filter(user => user.id !== id))
    }
  }

  const handleNewUser = () => {
    navigate('/register-user')
  }

  const filteredData = whitelistData.filter(user =>
    user.usuario.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <main className="min-h-screen bg-surface">
      {/* Header */}
      <header className="bg-slate-50 dark:bg-slate-950 sticky top-0 z-50 bg-slate-100/50 dark:bg-slate-900/50 backdrop-blur-xl">
        <div className="flex justify-between items-center w-full px-8 py-4 mx-auto max-w-[1440px]">
          <div className="flex items-center gap-4">
            <span className="text-xl font-black text-blue-900 dark:text-blue-200 tracking-tighter uppercase">RADIUSBACK</span>
          </div>
          <div className="flex items-center gap-8">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-xs font-label tracking-widest text-outline uppercase">Identificador</span>
              <span className="text-blue-900 dark:text-blue-400 font-bold font-inter tracking-tight">RUC: 20601234567</span>
            </div>
            <div className="h-8 w-[1px] bg-outline-variant/30 hidden md:block"></div>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-highest text-primary font-bold transition-all duration-300 hover:bg-primary hover:text-on-primary active:scale-95">
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-8 py-12">
        {/* Hero Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-headline font-extrabold tracking-tight text-primary mb-2">
            Gestión de Lista Blanca
          </h1>
          <p className="text-on-surface-variant max-w-2xl leading-relaxed">
            Administre los accesos autorizados y credenciales de red con precisión técnica. Cargue archivos masivos o gestione registros individuales.
          </p>
        </div>

        {/* Action Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
          {/* Quick Actions Card */}
          <div className="md:col-span-8 bg-surface-container-lowest rounded-xl p-8 flex flex-col justify-between border border-outline-variant/15 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <span className="text-8xl">☁️</span>
            </div>
            <div className="relative z-10">
              <h2 className="text-lg font-bold text-primary mb-6 flex items-center gap-2">
                Acciones de Importación
              </h2>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={handleDownloadTemplate}
                  className="flex items-center gap-3 px-6 py-3 rounded-lg bg-primary-container text-on-primary-container font-bold transition-all duration-300 hover:brightness-110 active:scale-95 shadow-lg shadow-primary/10"
                >
                  Descargar Plantilla
                </button>
                <button
                  onClick={handleUploadFile}
                  className="flex items-center gap-3 px-6 py-3 rounded-lg bg-surface-container-high text-primary font-bold transition-all duration-300 hover:bg-primary hover:text-on-primary active:scale-95 border border-primary/10"
                >
                  Subir Archivo
                </button>
              </div>
            </div>
          </div>

          {/* Registry Stats Card */}
          <div className="md:col-span-4 bg-primary text-on-primary rounded-xl p-8 flex flex-col justify-between shadow-xl shadow-primary/20">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-4xl opacity-50">👥</span>
                <span className="bg-on-primary/20 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase">Live</span>
              </div>
              <h2 className="text-2xl font-bold mb-1">Registro de Usuarios</h2>
              <p className="text-on-primary/70 text-sm">Añada nuevos terminales a la red de forma manual.</p>
            </div>
            <button
              onClick={handleNewUser}
              className="mt-8 w-full py-3 bg-on-primary text-primary font-black rounded-lg transition-transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
            >
              + NUEVO REGISTRO
            </button>
          </div>
        </div>

        {/* Data Table Section */}
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/15 overflow-hidden">
          {/* Table Controls */}
          <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-surface-container-low/50">
            <div className="relative w-full md:w-96">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-outline">🔍</span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest border-none rounded-lg focus:ring-2 focus:ring-primary/40 text-sm placeholder:text-outline transition-all"
                placeholder="Buscar por usuario o IP..."
              />
            </div>
            <button
              onClick={handleDeleteAll}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-error-container text-on-error-container font-bold text-sm transition-all hover:bg-error hover:text-on-error active:scale-95"
            >
              🗑️ Eliminar Todo
            </button>
          </div>

          {/* Data Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low/30 border-b border-outline-variant/10">
                  <th className="px-8 py-5 text-xs font-label tracking-widest text-outline uppercase">Usuario</th>
                  <th className="px-8 py-5 text-xs font-label tracking-widest text-outline uppercase">Password</th>
                  <th className="px-8 py-5 text-xs font-label tracking-widest text-outline uppercase">Fecha de Creación</th>
                  <th className="px-8 py-5 text-xs font-label tracking-widest text-outline uppercase text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {filteredData.length > 0 ? (
                  filteredData.map((user) => (
                    <tr key={user.id} className="group hover:bg-surface-container-low transition-colors">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary-fixed text-primary flex items-center justify-center font-bold text-xs">
                            {user.usuario.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-medium text-on-surface">{user.usuario}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className="font-mono text-outline tracking-widest">{user.password}</span>
                      </td>
                      <td className="px-8 py-5 text-sm text-on-surface-variant font-medium">{user.fechaCreacion}</td>
                      <td className="px-8 py-5 text-right">
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="p-2 rounded-full text-outline hover:text-error hover:bg-error-container/20 transition-all"
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-8 py-12 text-center text-on-surface-variant">
                      No se encontraron registros
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </main>
  )
}
