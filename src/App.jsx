import { useEffect, useState } from 'react'

const initialVehicle = {
  placa: '', marca: '', modelo: '', ano: '', cor: '',
  tipo: '', combustivel: '', quilometragem: ''
}

function validateVehicle(vehicle) {
  const errors = {}
  const plate = vehicle.placa.trim().toUpperCase().replace(/[^A-Z0-9]/g, '')
  if (!plate) errors.placa = 'Informe a placa.'
  else if (!/^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/.test(plate))
    errors.placa = 'Use o padrão ABC1D23 ou ABC1234.'

  ;['marca', 'modelo', 'cor', 'tipo', 'combustivel'].forEach((field) => {
    if (!vehicle[field].trim()) errors[field] = 'Este campo é obrigatório.'
  })

  const year = Number(vehicle.ano)
  const currentYear = new Date().getFullYear()
  if (!vehicle.ano) errors.ano = 'Informe o ano.'
  else if (!Number.isInteger(year) || year < 1950 || year > currentYear + 1)
    errors.ano = `Informe um ano entre 1950 e ${currentYear + 1}.`

  if (vehicle.quilometragem === '') errors.quilometragem = 'Informe a quilometragem.'
  else if (!Number.isFinite(Number(vehicle.quilometragem)) || Number(vehicle.quilometragem) < 0)
    errors.quilometragem = 'A quilometragem não pode ser negativa.'

  return errors
}

export default function App() {
  const [vehicle, setVehicle] = useState(initialVehicle)
  const [errors, setErrors] = useState({})
  const [isValid, setIsValid] = useState(false)
  const [requestVisible, setRequestVisible] = useState(false)
  const [notice, setNotice] = useState('')

  // Valida novamente sempre que os dados do formulário mudam.
  useEffect(() => {
    const validation = validateVehicle(vehicle)
    setErrors(validation)
    setIsValid(Object.keys(validation).length === 0)
    setRequestVisible(false)
    setNotice('')
  }, [vehicle])

  function handleChange(event) {
    const { name, value } = event.target
    setVehicle((current) => ({
      ...current,
      [name]: name === 'placa' ? value.toUpperCase() : value
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!isValid) return
    setRequestVisible(true)
    setNotice('Dados válidos! A requisição POST foi montada abaixo. Nenhum backend foi acionado.')
  }

  function handleClear() {
    setVehicle(initialVehicle)
    setRequestVisible(false)
    setNotice('')
  }

  const postBody = {
    placa: vehicle.placa.trim().toUpperCase().replace(/[^A-Z0-9]/g, ''),
    marca: vehicle.marca.trim(),
    modelo: vehicle.modelo.trim(),
    ano: Number(vehicle.ano),
    cor: vehicle.cor.trim(),
    tipo: vehicle.tipo,
    combustivel: vehicle.combustivel,
    quilometragem: Number(vehicle.quilometragem)
  }

  const field = (name, label, props = {}) => (
    <div className={`field ${errors[name] ? 'has-error' : ''}`}>
      <label htmlFor={name}>{label}<span aria-hidden="true"> *</span></label>
      <input id={name} name={name} value={vehicle[name]} onChange={handleChange}
        aria-invalid={Boolean(errors[name])} aria-describedby={`${name}-error`}
        {...props} />
      <small className="error" id={`${name}-error`}>{errors[name] || ' '}</small>
    </div>
  )

  const select = (name, label, options) => (
    <div className={`field ${errors[name] ? 'has-error' : ''}`}>
      <label htmlFor={name}>{label}<span aria-hidden="true"> *</span></label>
      <select id={name} name={name} value={vehicle[name]} onChange={handleChange}
        aria-invalid={Boolean(errors[name])} aria-describedby={`${name}-error`}>
        <option value="">Selecione...</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
      <small className="error" id={`${name}-error`}>{errors[name] || ' '}</small>
    </div>
  )

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Norteador início">
          <span className="brand-mark">N</span>
          <span>NORTEADOR<small>GESTÃO DE VEÍCULOS</small></span>
        </a>
        <span className="top-tag">MÃO NA MASSA 2 · DESENVOLVIMENTO WEB III</span>
      </header>

      <section className="intro">
        <div>
          <p className="eyebrow">CADASTRO • FROTA</p>
          <h1>Cadastro de <em>veículos</em></h1>
          <p className="subtitle">Preencha os dados do veículo. Os campos são validados enquanto você digita.</p>
        </div>
        <div className="intro-icon" aria-hidden="true">🚘</div>
      </section>

      <section className="content-grid">
        <form className="form-card" onSubmit={handleSubmit} noValidate>
          <div className="card-heading">
            <div><span className="step">01</span><div><h2>Informações do veículo</h2><p>Dados de identificação e características</p></div></div>
            <span className="required-note">* Obrigatório</span>
          </div>

          <div className="form-grid">
            {field('placa', 'Placa', { placeholder: 'ABC1D23', maxLength: 7, autoCapitalize: 'characters' })}
            {field('marca', 'Marca', { placeholder: 'Ex.: Chevrolet' })}
            {field('modelo', 'Modelo', { placeholder: 'Ex.: Onix' })}
            {field('ano', 'Ano de fabricação', { type: 'number', min: 1950, max: new Date().getFullYear() + 1, placeholder: '2022' })}
            {field('cor', 'Cor', { placeholder: 'Ex.: Prata' })}
            {select('tipo', 'Tipo de veículo', ['Passeio', 'Utilitário', 'Motocicleta', 'Caminhão', 'Ônibus', 'Van'])}
            {select('combustivel', 'Combustível', ['Flex', 'Gasolina', 'Etanol', 'Diesel', 'Elétrico', 'Híbrido', 'GNV'])}
            {field('quilometragem', 'Quilometragem (km)', { type: 'number', min: 0, placeholder: 'Ex.: 35000' })}
          </div>

          <div className={`validation-banner ${isValid ? 'success' : ''}`}>
            <span className="status-dot"></span>
            {isValid ? 'Todos os dados foram preenchidos corretamente.' : 'Preencha os campos obrigatórios para liberar o cadastro.'}
          </div>

          <div className="form-actions">
            <button className="btn-secondary" type="button" onClick={handleClear}>Limpar formulário</button>
            <button className="btn-primary" type="submit" disabled={!isValid}>Gerar requisição POST <span>→</span></button>
          </div>
          {notice && <p className="notice" role="status">{notice}</p>}
        </form>

        <aside className="side-column">
          <div className="info-card">
            <span className="side-icon">✓</span>
            <h3>Validação em tempo real</h3>
            <p>Os dados são verificados a cada alteração. Corrija os campos indicados para habilitar o botão.</p>
            <div className="mini-status"><span className={isValid ? 'on' : ''}></span>{isValid ? 'Cadastro válido' : 'Aguardando dados válidos'}</div>
          </div>
          <div className="info-card code-info">
            <span className="code-symbol">{'{ }'}</span>
            <h3>Integração REST</h3>
            <p>Ao gerar a requisição, você visualizará o método POST e o JSON que seria enviado ao endpoint.</p>
            <span className="method-pill">POST · application/json</span>
          </div>
        </aside>
      </section>

      {requestVisible && (
        <section className="request-card" aria-live="polite">
          <div className="request-header">
            <div><span className="step">02</span><div><h2>Requisição preparada</h2><p>Pré-visualização da chamada REST (não enviada).</p></div></div>
            <span className="method-pill">POST</span>
          </div>
          <div className="endpoint"><span>ENDPOINT</span><code>https://api.seu-sistema.com/veiculos</code></div>
          <div className="json-heading"><span>BODY · JSON</span><button type="button" onClick={() => navigator.clipboard?.writeText(JSON.stringify(postBody, null, 2))}>Copiar JSON</button></div>
          <pre><code>{JSON.stringify(postBody, null, 2)}</code></pre>
        </section>
      )}

      <footer><span>IFSC · Desenvolvimento Web III</span><span>React · useState · useEffect · onChange</span></footer>
    </main>
  )
}