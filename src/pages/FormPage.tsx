import { useState } from 'react'
import { Sidebar } from '../components/Sidebar'
import { TopBar } from '../components/TopBar'

export const FormPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCompany, setFilterCompany] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')

  const accesses = [
    {
      id: '#ACC-9920',
      email: 'a.martinez@telecomcorp.pe',
      company: 'Telecom Corp S.A.',
      ruc: '20602234567',
      status: 'active',
      actions: true
    },
    {
      id: '#ACC-9921',
      email: 'j.rojas@netlink.pe',
      company: 'NetLink Solutions',
      ruc: '20901232234',
      status: 'active',
      actions: true
    },
    {
      id: '#ACC-9844',
      email: 'l.castillo@innova.isp.com',
      company: 'Innova ISP',
      ruc: '20904234567',
      status: 'inactive',
      actions: true
    },
  ]

  return (
    <div className="flex h-screen bg-surface">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <TopBar />

        {/* Content */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto px-8 py-6">
            {/* Header */}
            <div className="mb-8 flex items-start justify-between">
              <div>
                <h1 className="text-headline-lg text-on-surface mb-2">Administración de Accesos</h1>
                <p className="text-body-md text-on-surface-variant">
                  Gestiona las credenciales de red, monitoea estados y asigna permisos por empresa dentro del ecosistema Radiusback.
                </p>
              </div>
              <button className="btn-primary flex items-center gap-2">
                <span>+ Crear Acceso</span>
              </button>
            </div>

            {/* Filters and Search */}
            <div className="card mb-8">
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                {/* Search */}
                <div className="flex-1 relative">
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-outline-variant" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Buscar por email o RUC..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-surface-container-highest border-0 rounded-md text-on-surface placeholder:text-outline/50 focus:ring-2 focus:ring-primary/40"
                  />
                </div>

                {/* Filter by Company */}
                <select
                  value={filterCompany}
                  onChange={(e) => setFilterCompany(e.target.value)}
                  className="px-4 py-2.5 bg-surface-container-highest border-0 rounded-md text-on-surface focus:ring-2 focus:ring-primary/40"
                >
                  <option value="all">Filtrar por Empresa</option>
                  <option value="telecom">Telecom Corp S.A.</option>
                  <option value="netlink">NetLink Solutions</option>
                  <option value="innova">Innova ISP</option>
                </select>

                {/* Filter by Status */}
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2.5 bg-surface-container-highest border-0 rounded-md text-on-surface focus:ring-2 focus:ring-primary/40"
                >
                  <option value="all">Todos los Estados</option>
                  <option value="active">Activos</option>
                  <option value="inactive">Inactivos</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-outline-variant/20 bg-surface-container-low">
                      <th className="text-left text-label-sm text-on-surface-variant py-4 px-4">ID DE ACCESO</th>
                      <th className="text-left text-label-sm text-on-surface-variant py-4 px-4">EMAIL DE USUARIO</th>
                      <th className="text-left text-label-sm text-on-surface-variant py-4 px-4">EMPRESA (RUC)</th>
                      <th className="text-left text-label-sm text-on-surface-variant py-4 px-4">ESTADO</th>
                      <th className="text-left text-label-sm text-on-surface-variant py-4 px-4">ACCIONES</th>
                    </tr>
                  </thead>
                  <tbody>
                    {accesses.map((access) => (
                      <tr
                        key={access.id}
                        className="border-b border-outline-variant/10 hover:bg-surface-container-low transition-colors"
                      >
                        <td className="py-4 px-4">
                          <span className="font-mono text-sm font-semibold text-primary">{access.id}</span>
                        </td>
                        <td className="py-4 px-4">
                          <p className="text-sm text-on-surface">{access.email}</p>
                        </td>
                        <td className="py-4 px-4">
                          <div>
                            <p className="text-sm font-medium text-on-surface">{access.company}</p>
                            <p className="text-xs text-on-surface-variant">{access.ruc}</p>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span
                            className={access.status === 'active' ? 'chip-active' : 'chip-inactive'}
                          >
                            {access.status === 'active' ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <button className="p-2 rounded-md hover:bg-surface-container-high transition-colors text-primary">
                              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" />
                              </svg>
                            </button>
                            <button className="p-2 rounded-md hover:bg-surface-container-high transition-colors text-error">
                              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-9l-1 1H5v2h14V4z" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between px-4 py-4 border-t border-outline-variant/20">
                <p className="text-sm text-on-surface-variant">Mostrando 1-3 de 42 resultados</p>
                <div className="flex items-center gap-2">
                  <button className="w-8 h-8 rounded-md border border-outline-variant/20 hover:bg-surface-container-high transition-colors">
                    ←
                  </button>
                  <button className="w-8 h-8 rounded-md bg-primary text-on-primary font-medium">
                    1
                  </button>
                  <button className="w-8 h-8 rounded-md border border-outline-variant/20 hover:bg-surface-container-high transition-colors">
                    2
                  </button>
                  <button className="w-8 h-8 rounded-md border border-outline-variant/20 hover:bg-surface-container-high transition-colors">
                    3
                  </button>
                  <button className="w-8 h-8 rounded-md border border-outline-variant/20 hover:bg-surface-container-high transition-colors">
                    →
                  </button>
                </div>
              </div>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
              <div className="card-elevated bg-primary text-on-primary">
                <p className="text-label-sm opacity-90 mb-2">TOTAL ACCESOS</p>
                <h3 className="text-display-md font-bold">1,284</h3>
                <p className="text-body-sm opacity-90 mt-2">+1% respecto al mes anterior</p>
              </div>

              <div className="card">
                <h3 className="text-headline-md text-on-surface mb-4">ESTADO DE RED</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-sm text-on-surface">Tasa de Autenticación</span>
                    <span className="ml-auto text-sm font-bold text-on-surface">99.8%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span className="text-sm text-on-surface">Sincronización optimizada con RADIUS</span>
                    <span className="ml-auto text-sm font-bold text-on-surface">Core.</span>
                  </div>
                </div>
              </div>

              <div className="card bg-surface-container-high">
                <h3 className="text-headline-md text-on-surface mb-4">AYUDA RÁPIDA</h3>
                <div className="space-y-2">
                  <button className="w-full flex items-center gap-2 text-primary hover:underline text-sm font-semibold">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                    </svg>
                    Manual de Configuración
                  </button>
                  <button className="w-full flex items-center gap-2 text-primary hover:underline text-sm font-semibold">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11 5v14h2V5zm4.827 7c.565.935.173 2.905-.829 4.83l1.659 1.659c1.902-2.386 2.546-5.192 1.458-7.489L15.827 12zM2.515 9.514c-1.087 2.297-.444 5.103 1.458 7.489l1.659-1.659c-1.002-1.925-1.394-3.895-.829-4.83l-1.288-1z" />
                    </svg>
                    Soporte Técnico
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
