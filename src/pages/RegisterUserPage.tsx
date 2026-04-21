import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export const RegisterUserPage = () => {
  const [usuario, setUsuario] = useState('')
  const [contraseña, setContraseña] = useState('')
  const [confirmarContraseña, setConfirmarContraseña] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    // Validaciones
    if (!usuario.trim()) {
      setError('El nombre de usuario es requerido')
      return
    }

    if (!contraseña) {
      setError('La contraseña es requerida')
      return
    }

    if (contraseña !== confirmarContraseña) {
      setError('Las contraseñas no coinciden')
      return
    }

    if (contraseña.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres')
      return
    }

    try {
      setLoading(true)

      // TODO: Cambiar URL por tu API real
      const response = await axios.post('http://localhost:3000/api/whitelist/users', {
        usuario,
        contraseña,
      })

      setSuccess('Usuario registrado exitosamente')
      
      // Limpiar formulario
      setUsuario('')
      setContraseña('')
      setConfirmarContraseña('')

      // Redirigir después de 2 segundos
      setTimeout(() => {
        navigate('/whitelist')
      }, 2000)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al registrar el usuario')
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleBackClick = () => {
    navigate('/whitelist')
  }

  return (
    <main className="min-h-screen bg-surface">
      {/* Header */}
      <header className="bg-slate-50 dark:bg-slate-950 sticky top-0 z-50 bg-slate-100/50 dark:bg-slate-900/50 backdrop-blur-xl">
        <div className="flex justify-between items-center w-full px-8 py-4 mx-auto">
          <div className="flex items-center gap-4">
            <span className="text-xl font-black text-blue-900 dark:text-blue-200 tracking-tighter">RADIUSBACK</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-slate-500 dark:text-slate-400 font-medium text-sm">RUC: 20601234567</span>
            <button className="flex items-center gap-2 text-blue-700 dark:text-blue-300 font-bold hover:text-blue-800 dark:hover:text-blue-200 transition-all duration-300 active:scale-95">
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Back Navigation */}
        <div className="mb-12">
          <button
            onClick={handleBackClick}
            className="group flex items-center gap-3 text-secondary hover:text-primary transition-colors duration-300"
          >
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container-low group-hover:bg-primary-fixed transition-colors">
              ← 
            </div>
            <span className="font-semibold tracking-tight">Volver al listado</span>
          </button>
        </div>

        {/* Centered Form Canvas */}
        <div className="flex flex-col items-center justify-center">
          <div className="w-full max-w-xl">
            {/* Header Section */}
            <div className="mb-8 text-center">
              <h1 className="text-4xl font-extrabold tracking-tighter text-primary mb-2">
                Registro de Nuevo Usuario
              </h1>
              <p className="text-on-surface-variant font-medium">
                Configure las credenciales de acceso para la nueva cuenta del sistema.
              </p>
            </div>

            {/* Form Card */}
            <div className="bg-surface-container-lowest rounded-xl p-8 lg:p-12 shadow-[0_20px_40px_rgba(0,77,153,0.06)] border border-outline-variant/15">
              {/* Error Message */}
              {error && (
                <div className="mb-6 flex items-center gap-3 p-4 bg-error-container rounded-lg border border-error/10">
                  <span className="text-xl">⚠️</span>
                  <p className="text-sm font-medium text-on-error-container">{error}</p>
                </div>
              )}

              {/* Success Message */}
              {success && (
                <div className="mb-6 flex items-center gap-3 p-4 bg-green-100 rounded-lg border border-green-300">
                  <span className="text-xl">✅</span>
                  <p className="text-sm font-medium text-green-800">{success}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* User Input */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold tracking-widest text-secondary uppercase px-1">
                    Usuario (Nombre/ID)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={usuario}
                      onChange={(e) => setUsuario(e.target.value)}
                      className="w-full bg-surface-container-low border-none rounded-lg px-4 py-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/40 transition-all outline-none"
                      placeholder="Ej. jsmith_telecom"
                      disabled={loading}
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-outline">
                      👤
                    </div>
                  </div>
                </div>

                {/* Password Input */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold tracking-widest text-secondary uppercase px-1">
                    Contraseña
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      value={contraseña}
                      onChange={(e) => setContraseña(e.target.value)}
                      className="w-full bg-surface-container-low border-none rounded-lg px-4 py-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/40 transition-all outline-none"
                      placeholder="••••••••••••"
                      disabled={loading}
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-outline">
                      🔒
                    </div>
                  </div>
                </div>

                {/* Confirm Password Input */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold tracking-widest text-secondary uppercase px-1">
                    Confirmar Contraseña
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      value={confirmarContraseña}
                      onChange={(e) => setConfirmarContraseña(e.target.value)}
                      className="w-full bg-surface-container-low border-none rounded-lg px-4 py-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/40 transition-all outline-none"
                      placeholder="••••••••••••"
                      disabled={loading}
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-outline">
                      🔐
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary text-on-primary font-bold py-5 rounded-lg hover:bg-primary-container transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-3 shadow-lg shadow-primary/20 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    <span>{loading ? 'Registrando...' : 'Agregar Usuario'}</span>
                    {!loading && <span>👤</span>}
                  </button>
                </div>
              </form>
            </div>

            {/* Footer Info */}
            <div className="mt-8 flex items-center justify-center gap-4 text-sm text-outline">
              <div className="flex items-center gap-1">
                <span>🔐</span>
                <span>Encriptación AES-256</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-outline-variant"></div>
              <div className="flex items-center gap-1">
                <span>⚡</span>
                <span>Sincronización en tiempo real</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="fixed bottom-0 right-0 p-12 pointer-events-none opacity-10">
        <div className="w-64 h-64 bg-primary-container rounded-full blur-[120px]"></div>
      </div>
      <div className="fixed top-20 left-0 p-12 pointer-events-none opacity-5">
        <div className="w-96 h-96 bg-tertiary-container rounded-full blur-[150px]"></div>
      </div>
    </main>
  )
}
