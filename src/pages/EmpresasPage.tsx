import { useState } from 'react'
import { Sidebar } from '../components/Sidebar'
import { TopBar } from '../components/TopBar'

export const EmpresasPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterDate, setFilterDate] = useState('30')

  const companies = [
    {
      id: 'ENT-2821',
      logo: '🌐',
      name: 'TechFlow Solutions',
      ruc: '20691234567',
      type: 'Administrador',
      icon: 'T'
    },
    {
      id: 'ENT-4432',
      logo: '🎯',
      name: 'Nexus Logistics',
      ruc: '20945678912',
      type: 'Socio',
      icon: 'N'
    },
    {
      id: 'ENT-1109',
      logo: '⚕️',
      name: 'VitalLink Health',
      ruc: '20127873456',
      type: 'Cliente',
      icon: 'V'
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
                <h1 className="text-headline-lg text-on-surface mb-2">Empresas</h1>
                <p className="text-body-md text-on-surface-variant">
                  Administra los perfiles de empresa y sus configuraciones de red.
                </p>
              </div>
              <button className="btn-primary flex items-center gap-2">
                <span>+ Nueva Empresa</span>
              </button>
            </div>

            {/* Filters and Search */}
            <div className="card mb-8">
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Search */}
                <div className="flex-1 relative">
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-outline-variant" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Buscar por RUC, nombre o tipo..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-surface-container-highest border-0 rounded-md text-on-surface placeholder:text-outline/50 focus:ring-2 focus:ring-primary/40"
                  />
                </div>

                {/* Filter by Type */}
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-4 py-2.5 bg-surface-container-highest border-0 rounded-md text-on-surface focus:ring-2 focus:ring-primary/40"
                >
                  <option value="all">Todos los Tipos</option>
                  <option value="admin">Administrador</option>
                  <option value="partner">Socio</option>
                  <option value="client">Cliente</option>
                </select>

                {/* Filter by Date */}
                <select
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                  className="px-4 py-2.5 bg-surface-container-highest border-0 rounded-md text-on-surface focus:ring-2 focus:ring-primary/40"
                >
                  <option value="30">Últimos 30 días</option>
                  <option value="60">Últimos 60 días</option>
                  <option value="90">Últimos 90 días</option>
                  <option value="all">Todo el tiempo</option>
                </select>
              </div>
            </div>

            {/* Companies Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {companies.map((company) => (
                <div key={company.id} className="card group cursor-pointer hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center text-2xl">
                      {company.logo}
                    </div>
                    <button className="p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg className="w-5 h-5 text-on-surface-variant" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                      </svg>
                    </button>
                  </div>

                  <h3 className="text-headline-sm text-on-surface mb-1">{company.name}</h3>
                  <p className="text-label-sm text-on-surface-variant mb-3">ID: {company.id}</p>

                  <div className="mb-4">
                    <p className="text-label-sm text-on-surface-variant mb-1">RUC</p>
                    <p className="text-body-md font-mono text-on-surface">{company.ruc}</p>
                  </div>

                  <div className="mb-4 pb-4 border-b border-outline-variant/20">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                      {company.type}
                    </span>
                  </div>

                  <button className="w-full py-2 px-3 rounded-md bg-surface-container-high text-on-surface hover:bg-surface-container text-sm font-medium transition-colors">
                    Ver Detalles →
                  </button>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="card flex items-center justify-between">
              <p className="text-sm text-on-surface-variant">Mostrando 1 a 3 de 12 empresas</p>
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
        </main>
      </div>
    </div>
  )
}
