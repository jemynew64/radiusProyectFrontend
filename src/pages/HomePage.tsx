import { Sidebar } from '../components/Sidebar'
import { TopBar } from '../components/TopBar'

export const HomePage = () => {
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
            <div className="mb-8">
              <h1 className="text-headline-lg text-on-surface mb-2">Bienvenido a RADIUSBACK</h1>
              <p className="text-body-md text-on-surface-variant">Control y monitoreo de inteligencia de red en tiempo real.</p>
            </div>

            {/* Cards Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Company Card */}
              <div className="card">
                <div className="mb-4">
                  <p className="text-label-sm text-on-surface-variant mb-2">EMPRESA REGISTRADA</p>
                  <h3 className="text-headline-md text-on-surface">Telecom Solutions S.A.</h3>
                  <p className="text-body-sm text-on-surface-variant mt-2">RUC: 20601234567</p>
                </div>
                <button className="text-primary text-sm font-semibold hover:underline">Gestionar Empresas →</button>
              </div>

              {/* User Role Card */}
              <div className="card">
                <div className="mb-4">
                  <p className="text-label-sm text-on-surface-variant mb-2">TIPO DE USUARIO</p>
                  <h3 className="text-headline-md text-on-surface">Administrador</h3>
                  <p className="text-body-sm text-on-surface-variant mt-2">Acceso total e configuraciones</p>
                </div>
                <button className="text-primary text-sm font-semibold hover:underline">Ver Permisos →</button>
              </div>

              {/* Total Access Card */}
              <div className="card-elevated bg-primary text-on-primary">
                <div className="mb-4">
                  <p className="text-label-sm opacity-90 mb-2">ACCESOS TOTALES</p>
                  <h3 className="text-display-md font-bold">1,284</h3>
                  <p className="text-body-sm opacity-90 mt-2">↓ +12% este mes</p>
                </div>
              </div>
            </div>

            {/* Recent Access History */}
            <div className="card mb-8">
              <h2 className="text-headline-md text-on-surface mb-6">Últimos accesos creados</h2>
              <p className="text-body-sm text-on-surface-variant mb-6">Historial de registros recientes en el sistema.</p>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-outline-variant/20">
                      <th className="text-left text-label-sm text-on-surface-variant py-3 px-4">USUARIO</th>
                      <th className="text-left text-label-sm text-on-surface-variant py-3 px-4">IP DESTINO</th>
                      <th className="text-left text-label-sm text-on-surface-variant py-3 px-4">FECHA DE CREACIÓN</th>
                      <th className="text-left text-label-sm text-on-surface-variant py-3 px-4">ESTADO</th>
                      <th className="text-left text-label-sm text-on-surface-variant py-3 px-4">ACCIÓN</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-outline-variant/10 hover:bg-surface-container-low transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center text-xs">
                            JS
                          </div>
                          <div>
                            <p className="font-medium text-on-surface">Juan Sánchez</p>
                            <p className="text-xs text-on-surface-variant">sanchez@telecom.pe</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-mono text-sm text-on-surface">192.166.20.45</td>
                      <td className="py-4 px-4 text-on-surface-variant">24 Oct 2023, 14:30</td>
                      <td className="py-4 px-4">
                        <span className="chip-active">ACTIVO</span>
                      </td>
                      <td className="py-4 px-4">
                        <button className="text-primary hover:text-primary-container transition-colors">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                    <tr className="border-b border-outline-variant/10 hover:bg-surface-container-low transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center text-xs">
                            MA
                          </div>
                          <div>
                            <p className="font-medium text-on-surface">María Alva</p>
                            <p className="text-xs text-on-surface-variant">m.alva@pr@otro.com</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-mono text-sm text-on-surface">18.0.0.522</td>
                      <td className="py-4 px-4 text-on-surface-variant">24 Oct 2023, 12:15</td>
                      <td className="py-4 px-4">
                        <span className="chip-active">ACTIVO</span>
                      </td>
                      <td className="py-4 px-4">
                        <button className="text-primary hover:text-primary-container transition-colors">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                    <tr className="border-b border-outline-variant/10 hover:bg-surface-container-low transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-tertiary/20 text-tertiary font-bold flex items-center justify-center text-xs">
                            RP
                          </div>
                          <div>
                            <p className="font-medium text-on-surface">Roberto Prado</p>
                            <p className="text-xs text-on-surface-variant">r.prado@otro.com</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-mono text-sm text-on-surface">177.16.284.3</td>
                      <td className="py-4 px-4 text-on-surface-variant">23 Oct 2023, 18:45</td>
                      <td className="py-4 px-4">
                        <span className="chip-inactive">INACTIVO</span>
                      </td>
                      <td className="py-4 px-4">
                        <button className="text-primary hover:text-primary-container transition-colors">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="text-center mt-6">
                <button className="text-primary font-semibold hover:underline">VER TODOS LOS REGISTROS</button>
              </div>
            </div>

            {/* Infrastructure Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 card">
                <h3 className="text-headline-md text-on-surface mb-6">Estado de Infraestructura</h3>
                <p className="text-body-sm text-on-surface-variant mb-8">Métricas globales de latencia y throughput de red.</p>

                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-label-sm text-on-surface-variant">Carga del Servidor RADIUS</span>
                      <span className="text-headline-sm text-on-surface font-bold">64%</span>
                    </div>
                    <div className="w-full bg-surface-container-high rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{ width: '64%' }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-label-sm text-on-surface-variant">Uso de Base de Datos</span>
                      <span className="text-headline-sm text-on-surface font-bold">28%</span>
                    </div>
                    <div className="w-full bg-surface-container-high rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{ width: '28%' }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-surface rounded-lg border border-outline-variant/20 flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                  </svg>
                  <p className="text-body-sm text-on-surface">
                    El sistema RADIUS está operando dentro de los parámetros normales. Próximo mantenimiento programado: 12 de Noviembre.
                  </p>
                </div>
              </div>

              {/* Call-to-action */}
              <div className="card-elevated bg-primary-container text-on-primary flex flex-col">
                <h3 className="text-headline-md font-bold mb-2">Network Intelligence</h3>
                <p className="text-body-sm opacity-90 mb-6 flex-1">
                  Optimización automática de rutas basada en patrones históricos de tráfico.
                </p>
                <button className="bg-on-primary text-primary font-bold py-2 px-4 rounded-md hover:bg-on-primary/90 transition-colors self-start">
                  REPORTE TÉCNICO
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
