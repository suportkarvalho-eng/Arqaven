import { useState } from 'react'
import CRM from './CRM.jsx'
import {
  LayoutDashboard, Users, Target, Map, Globe, Wallet,
  Settings, Bell, Search, Plus, ArrowUpRight,
  TrendingUp, BriefcaseBusiness, Menu, X, ChevronDown,
  CircleDollarSign, Activity, Clock3, Sparkles
} from 'lucide-react'

const navigation = [
  { title: 'VISÃO GERAL', items: [
    { label: 'Dashboard', icon: LayoutDashboard },
    { label: 'Prospecção', icon: Target },
    { label: 'Mapa comercial', icon: Map },
  ]},
  { title: 'COMERCIAL', items: [
    { label: 'CRM', icon: Users },
    { label: 'Oportunidades', icon: BriefcaseBusiness },
    { label: 'Sites e projetos', icon: Globe },
  ]},
  { title: 'FINANCEIRO', items: [
    { label: 'Carteira', icon: Wallet },
  ]},
]

const pipeline = [
  { name: 'Novos leads', count: 12, color: '#818cf8' },
  { name: 'Em contato', count: 8, color: '#38bdf8' },
  { name: 'Negociação', count: 5, color: '#fbbf24' },
  { name: 'Fechamento', count: 3, color: '#34d399' },
]

function App() {
  const [active, setActive] = useState('Dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">A</div>
          <div>
            <strong>ARQAVEN</strong>
            <span>BUSINESS OS</span>
          </div>
          <button className="close-menu" onClick={() => setSidebarOpen(false)}><X size={19}/></button>
        </div>

        <div className="workspace">
          <div className="workspace-icon">A</div>
          <div className="workspace-info">
            <strong>Meu negócio</strong>
            <span>Espaço de trabalho</span>
          </div>
          <ChevronDown size={15}/>
        </div>

        <nav>
          {navigation.map(group => (
            <div className="nav-group" key={group.title}>
              <p className="nav-heading">{group.title}</p>
              {group.items.map(item => {
                const Icon = item.icon
                return (
                  <button
                    key={item.label}
                    className={`nav-link ${active === item.label ? 'active' : ''}`}
                    onClick={() => { setActive(item.label); setSidebarOpen(false) }}
                  >
                    <Icon size={18}/>
                    <span>{item.label}</span>
                    {item.label === 'CRM' && <span className="nav-count">28</span>}
                  </button>
                )
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-link" onClick={() => setActive('Configurações')}>
            <Settings size={18}/><span>Configurações</span>
          </button>
          <div className="profile">
            <div className="avatar">SK</div>
            <div className="profile-info">
              <strong>Administrador</strong>
              <span>Plano inicial</span>
            </div>
            <ChevronDown size={15}/>
          </div>
        </div>
      </aside>

      {sidebarOpen && <div className="overlay" onClick={() => setSidebarOpen(false)}/>}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu" onClick={() => setSidebarOpen(true)}><Menu size={21}/></button>
            <div className="breadcrumb">Workspace <span>/</span> <strong>{active}</strong></div>
          </div>
          <div className="topbar-actions">
            <button className="search-button"><Search size={17}/><span>Buscar</span><kbd>⌘ K</kbd></button>
            <button className="icon-button notification"><Bell size={19}/><i/></button>
            <div className="top-avatar">SK</div>
          </div>
        </header>

        <div className="page-content">
          {active === "CRM" ? <CRM /> : <>
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><Sparkles size={13}/> CENTRAL DE INTELIGÊNCIA</div>
              <h1>{active === 'Dashboard' ? 'Visão geral' : active}</h1>
              <p>Acompanhe sua operação e transforme oportunidades em resultados.</p>
            </div>
            <button className="primary-button" onClick={() => setActive('Prospecção')}>
              <Plus size={17}/> Nova oportunidade
            </button>
          </section>

          <section className="insight-banner">
            <div className="insight-icon"><Sparkles size={20}/></div>
            <div className="insight-copy">
              <strong>Seu próximo passo começa aqui.</strong>
              <span>Organize seus contatos, acompanhe negociações e desenvolva novas oportunidades.</span>
            </div>
            <ArrowUpRight size={19}/>
          </section>

          <section className="section-heading">
            <div><h2>Indicadores da operação</h2><p>Resumo dos seus resultados</p></div>
            <button className="period-button">Últimos 30 dias <ChevronDown size={15}/></button>
          </section>

          <section className="stats-grid">
            <article className="stat-card">
              <div className="stat-top"><span>Leads cadastrados</span><div className="stat-icon purple"><Users size={18}/></div></div>
              <strong className="stat-value">28</strong>
              <div className="stat-foot"><span className="neutral-tag">Base atual</span><span>Total de contatos</span></div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span>Oportunidades</span><div className="stat-icon blue"><Target size={18}/></div></div>
              <strong className="stat-value">16</strong>
              <div className="stat-foot"><span className="neutral-tag">Em andamento</span><span>Pipeline comercial</span></div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span>Projetos ativos</span><div className="stat-icon green"><Globe size={18}/></div></div>
              <strong className="stat-value">03</strong>
              <div className="stat-foot"><span className="neutral-tag">Em produção</span><span>Sites e entregas</span></div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span>Receita registrada</span><div className="stat-icon gold"><CircleDollarSign size={18}/></div></div>
              <strong className="stat-value">R$ 0,00</strong>
              <div className="stat-foot"><span className="neutral-tag">Sem movimentação</span><span>Dados financeiros reais</span></div>
            </article>
          </section>

          <div className="dashboard-grid">
            <section className="panel pipeline-panel">
              <div className="panel-heading">
                <div><h2>Pipeline comercial</h2><p>Etapas das oportunidades</p></div>
                <button className="text-button" onClick={() => setActive('CRM')}>Abrir CRM <ArrowUpRight size={15}/></button>
              </div>
              <div className="pipeline-total"><strong>28</strong><span>contatos na operação</span></div>
              <div className="pipeline-bars">
                {pipeline.map(item => (
                  <div className="pipeline-item" key={item.name}>
                    <div className="pipeline-label"><span><i style={{background:item.color}}/>{item.name}</span><strong>{item.count}</strong></div>
                    <div className="bar-track"><div style={{width:`${item.count / 12 * 100}%`,background:item.color}}/></div>
                  </div>
                ))}
              </div>
            </section>

            <section className="panel activity-panel">
              <div className="panel-heading">
                <div><h2>Central de atividades</h2><p>Acompanhe sua rotina</p></div>
                <Activity size={19} className="muted-icon"/>
              </div>
              <div className="empty-activity">
                <div className="empty-icon"><Clock3 size={22}/></div>
                <strong>Nenhuma atividade registrada</strong>
                <span>Suas próximas tarefas e interações aparecerão aqui.</span>
              </div>
            </section>
          </div>

          <section className="panel leads-panel">
            <div className="panel-heading">
              <div><h2>Comece a desenvolver sua operação</h2><p>Atalhos para as principais ferramentas</p></div>
            </div>
            <div className="quick-grid">
              <button className="quick-card" onClick={() => setActive('Prospecção')}>
                <div className="quick-icon purple"><Target size={20}/></div>
                <strong>Encontrar clientes</strong>
                <span>Descubra novas oportunidades</span>
                <ArrowUpRight size={16}/>
              </button>
              <button className="quick-card" onClick={() => setActive('CRM')}>
                <div className="quick-icon blue"><Users size={20}/></div>
                <strong>Gerenciar contatos</strong>
                <span>Organize seu relacionamento</span>
                <ArrowUpRight size={16}/>
              </button>
              <button className="quick-card" onClick={() => setActive('Sites e projetos')}>
                <div className="quick-icon green"><Globe size={20}/></div>
                <strong>Criar um projeto</strong>
                <span>Desenvolva sites para clientes</span>
                <ArrowUpRight size={16}/>
              </button>
              <button className="quick-card" onClick={() => setActive('Carteira')}>
                <div className="quick-icon gold"><TrendingUp size={20}/></div>
                <strong>Acompanhar receitas</strong>
                <span>Consulte seu financeiro</span>
                <ArrowUpRight size={16}/>
              </button>
            </div>
          </section>

          <footer className="footer">
            <span>ARQAVEN BUSINESS OS</span>
            <span>Plataforma em desenvolvimento · Dados demonstrativos identificados</span>
          </footer>
          </>}
        </div>
      </main>
    </div>
  )
}

export default App
