import { useEffect, useMemo, useState } from 'react'
import { Plus, Search, Pencil, Trash2, X, Users, Building2, Mail, Phone } from 'lucide-react'

const stages = ['Novo lead', 'Em contato', 'Negociação', 'Fechamento', 'Perdido']
const emptyForm = { name: '', company: '', email: '', phone: '', stage: 'Novo lead' }

export default function CRM() {
  const [leads, setLeads] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('arqaven-leads') || '[]')
    } catch {
      return []
    }
  })
  const [search, setSearch] = useState('')
  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    localStorage.setItem('arqaven-leads', JSON.stringify(leads))
  }, [leads])

  const filtered = useMemo(() => leads.filter(lead =>
    [lead.name, lead.company, lead.email, lead.phone]
      .some(value => value?.toLowerCase().includes(search.toLowerCase()))
  ), [leads, search])

  function openNew() {
    setEditing(null)
    setForm(emptyForm)
    setShowForm(true)
  }

  function openEdit(lead) {
    setEditing(lead.id)
    setForm({ ...lead })
    setShowForm(true)
  }

  function saveLead(event) {
    event.preventDefault()
    if (!form.name.trim()) return

    if (editing) {
      setLeads(current => current.map(lead =>
        lead.id === editing ? { ...form, id: editing } : lead
      ))
    } else {
      setLeads(current => [
        { ...form, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
        ...current
      ])
    }

    setShowForm(false)
    setForm(emptyForm)
    setEditing(null)
  }

  function deleteLead(id) {
    if (window.confirm('Deseja realmente excluir este contato?')) {
      setLeads(current => current.filter(lead => lead.id !== id))
    }
  }

  function updateStage(id, stage) {
    setLeads(current => current.map(lead =>
      lead.id === id ? { ...lead, stage } : lead
    ))
  }

  return (
    <div className="crm-page">
      <div className="welcome-row">
        <div>
          <div className="eyebrow"><Users size={13}/> RELACIONAMENTO COMERCIAL</div>
          <h1>CRM</h1>
          <p>Cadastre contatos e acompanhe cada oportunidade comercial.</p>
        </div>
        <button className="primary-button" onClick={openNew}>
          <Plus size={17}/> Novo contato
        </button>
      </div>

      <div className="crm-summary">
        <div className="crm-summary-card">
          <span>Contatos cadastrados</span>
          <strong>{leads.length}</strong>
        </div>
        <div className="crm-summary-card">
          <span>Em negociação</span>
          <strong>{leads.filter(x => x.stage === 'Negociação').length}</strong>
        </div>
        <div className="crm-summary-card">
          <span>Fechamentos</span>
          <strong>{leads.filter(x => x.stage === 'Fechamento').length}</strong>
        </div>
      </div>

      <section className="panel crm-table-panel">
        <div className="crm-toolbar">
          <div>
            <h2>Base de contatos</h2>
            <p>Seus clientes e oportunidades cadastrados</p>
          </div>
          <label className="crm-search">
            <Search size={16}/>
            <input
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Buscar contato..."
            />
          </label>
        </div>

        {filtered.length === 0 ? (
          <div className="crm-empty">
            <div className="empty-icon"><Users size={22}/></div>
            <strong>{search ? 'Nenhum contato encontrado' : 'Sua base de contatos está vazia'}</strong>
            <span>{search ? 'Tente buscar por outro nome ou empresa.' : 'Cadastre seu primeiro contato para começar a organizar seu processo comercial.'}</span>
            {!search && <button className="primary-button" onClick={openNew}><Plus size={16}/> Cadastrar contato</button>}
          </div>
        ) : (
          <div className="crm-table-wrap">
            <table className="crm-table">
              <thead>
                <tr>
                  <th>CONTATO</th>
                  <th>EMPRESA</th>
                  <th>CONTATO DIRETO</th>
                  <th>ETAPA</th>
                  <th>AÇÕES</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(lead => (
                  <tr key={lead.id}>
                    <td>
                      <div className="crm-person">
                        <div className="crm-person-avatar">{lead.name.slice(0, 1).toUpperCase()}</div>
                        <strong>{lead.name}</strong>
                      </div>
                    </td>
                    <td>{lead.company || '—'}</td>
                    <td>
                      <div className="crm-contact">
                        {lead.email && <span><Mail size={13}/>{lead.email}</span>}
                        {lead.phone && <span><Phone size={13}/>{lead.phone}</span>}
                        {!lead.email && !lead.phone && '—'}
                      </div>
                    </td>
                    <td>
                      <select className="stage-select" value={lead.stage} onChange={event => updateStage(lead.id, event.target.value)}>
                        {stages.map(stage => <option key={stage}>{stage}</option>)}
                      </select>
                    </td>
                    <td>
                      <div className="crm-actions">
                        <button aria-label="Editar contato" onClick={() => openEdit(lead)}><Pencil size={15}/></button>
                        <button aria-label="Excluir contato" onClick={() => deleteLead(lead.id)}><Trash2 size={15}/></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {showForm && (
        <div className="crm-modal-backdrop" onMouseDown={event => {
          if (event.target === event.currentTarget) setShowForm(false)
        }}>
          <form className="crm-modal" onSubmit={saveLead}>
            <div className="crm-modal-heading">
              <div>
                <h2>{editing ? 'Editar contato' : 'Novo contato'}</h2>
                <p>Preencha os dados para organizar sua oportunidade.</p>
              </div>
              <button type="button" className="crm-close" onClick={() => setShowForm(false)}><X size={19}/></button>
            </div>

            <label>Nome *</label>
            <input required autoFocus value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Nome do contato"/>

            <label>Empresa</label>
            <input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder="Nome da empresa"/>

            <label>E-mail</label>
            <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="contato@empresa.com"/>

            <label>Telefone</label>
            <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Telefone ou WhatsApp"/>

            <label>Etapa comercial</label>
            <select value={form.stage} onChange={e => setForm({ ...form, stage: e.target.value })}>
              {stages.map(stage => <option key={stage}>{stage}</option>)}
            </select>

            <div className="crm-modal-actions">
              <button type="button" className="secondary-button" onClick={() => setShowForm(false)}>Cancelar</button>
              <button type="submit" className="primary-button">Salvar contato</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
