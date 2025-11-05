'use client'

import { useState } from 'react'

interface FormData {
  objetivo: string
  audiencia: string
  tom: string
  formato: string
  contexto: string
  restricoes: string
  exemplos: string
  caracteristicas: string[]
  nivelDetalhe: string
  idioma: string
}

const steps = [
  'Objetivo',
  'Audiência',
  'Características',
  'Contexto',
  'Revisão'
]

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<FormData>({
    objetivo: '',
    audiencia: '',
    tom: 'profissional',
    formato: 'texto',
    contexto: '',
    restricoes: '',
    exemplos: '',
    caracteristicas: [],
    nivelDetalhe: 'medio',
    idioma: 'portugues'
  })
  const [generatedPrompt, setGeneratedPrompt] = useState('')

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleCheckboxChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      caracteristicas: prev.caracteristicas.includes(value)
        ? prev.caracteristicas.filter(item => item !== value)
        : [...prev.caracteristicas, value]
    }))
  }

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      generatePrompt()
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const generatePrompt = () => {
    let prompt = ''

    // Cabeçalho
    prompt += '# PROMPT COMPLEXO ESTRUTURADO\n\n'

    // Objetivo Principal
    prompt += '## OBJETIVO PRINCIPAL\n'
    prompt += `${formData.objetivo}\n\n`

    // Audiência
    if (formData.audiencia) {
      prompt += '## AUDIÊNCIA-ALVO\n'
      prompt += `${formData.audiencia}\n\n`
    }

    // Configurações de Tom e Formato
    prompt += '## CONFIGURAÇÕES DE SAÍDA\n'
    prompt += `- Tom: ${formData.tom}\n`
    prompt += `- Formato: ${formData.formato}\n`
    prompt += `- Nível de Detalhe: ${formData.nivelDetalhe}\n`
    prompt += `- Idioma: ${formData.idioma}\n\n`

    // Características Desejadas
    if (formData.caracteristicas.length > 0) {
      prompt += '## CARACTERÍSTICAS DESEJADAS\n'
      formData.caracteristicas.forEach(car => {
        prompt += `- ${car}\n`
      })
      prompt += '\n'
    }

    // Contexto
    if (formData.contexto) {
      prompt += '## CONTEXTO\n'
      prompt += `${formData.contexto}\n\n`
    }

    // Restrições
    if (formData.restricoes) {
      prompt += '## RESTRIÇÕES E LIMITAÇÕES\n'
      prompt += `${formData.restricoes}\n\n`
    }

    // Exemplos
    if (formData.exemplos) {
      prompt += '## EXEMPLOS DE REFERÊNCIA\n'
      prompt += `${formData.exemplos}\n\n`
    }

    // Instruções de Execução
    prompt += '## INSTRUÇÕES DE EXECUÇÃO\n'
    prompt += '1. Analise cuidadosamente todos os requisitos acima\n'
    prompt += '2. Considere o contexto e as restrições fornecidas\n'
    prompt += '3. Gere uma resposta que atenda ao objetivo principal\n'
    prompt += '4. Mantenha o tom e formato especificados\n'
    prompt += '5. Inclua todos os elementos das características desejadas\n\n'

    prompt += '## FORMATO DE RESPOSTA\n'
    prompt += 'Estruture sua resposta de forma clara e organizada, seguindo o formato especificado acima.\n'

    setGeneratedPrompt(prompt)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPrompt)
    alert('Prompt copiado para a área de transferência!')
  }

  const downloadPrompt = () => {
    const element = document.createElement('a')
    const file = new Blob([generatedPrompt], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)
    element.download = 'prompt-complexo.txt'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const restart = () => {
    setCurrentStep(0)
    setFormData({
      objetivo: '',
      audiencia: '',
      tom: 'profissional',
      formato: 'texto',
      contexto: '',
      restricoes: '',
      exemplos: '',
      caracteristicas: [],
      nivelDetalhe: 'medio',
      idioma: 'portugues'
    })
    setGeneratedPrompt('')
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return formData.objetivo.trim().length > 0
      case 1:
        return formData.audiencia.trim().length > 0
      case 2:
        return formData.caracteristicas.length > 0
      case 3:
        return formData.contexto.trim().length > 0
      default:
        return true
    }
  }

  return (
    <div className="container">
      <header className="header">
        <h1>🤖 Construtor de Prompts Complexos</h1>
        <p>Crie prompts robustos e eficazes através de um processo guiado e interativo</p>
      </header>

      <main className="main-card">
        {!generatedPrompt ? (
          <>
            <div className="step-indicator">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`step ${index === currentStep ? 'active' : ''} ${
                    index < currentStep ? 'completed' : ''
                  }`}
                >
                  <div className="step-circle">{index + 1}</div>
                  <div className="step-label">{step}</div>
                </div>
              ))}
            </div>

            {currentStep === 0 && (
              <div className="question-section">
                <h2>Qual é o objetivo do seu prompt?</h2>
                <p>Descreva claramente o que você deseja alcançar com este prompt.</p>

                <div className="form-group">
                  <label htmlFor="objetivo">Objetivo Principal *</label>
                  <textarea
                    id="objetivo"
                    value={formData.objetivo}
                    onChange={(e) => handleInputChange('objetivo', e.target.value)}
                    placeholder="Ex: Criar um artigo técnico sobre inteligência artificial que explique conceitos complexos de forma acessível..."
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="formato">Formato de Saída</label>
                  <select
                    id="formato"
                    value={formData.formato}
                    onChange={(e) => handleInputChange('formato', e.target.value)}
                  >
                    <option value="texto">Texto corrido</option>
                    <option value="lista">Lista estruturada</option>
                    <option value="tabela">Tabela</option>
                    <option value="codigo">Código</option>
                    <option value="markdown">Markdown</option>
                    <option value="json">JSON</option>
                  </select>
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="question-section">
                <h2>Quem é a audiência-alvo?</h2>
                <p>Para quem este conteúdo será direcionado?</p>

                <div className="form-group">
                  <label htmlFor="audiencia">Audiência *</label>
                  <textarea
                    id="audiencia"
                    value={formData.audiencia}
                    onChange={(e) => handleInputChange('audiencia', e.target.value)}
                    placeholder="Ex: Desenvolvedores iniciantes que estão aprendendo programação web..."
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="tom">Tom de Voz</label>
                  <select
                    id="tom"
                    value={formData.tom}
                    onChange={(e) => handleInputChange('tom', e.target.value)}
                  >
                    <option value="profissional">Profissional</option>
                    <option value="casual">Casual</option>
                    <option value="academico">Acadêmico</option>
                    <option value="amigavel">Amigável</option>
                    <option value="tecnico">Técnico</option>
                    <option value="inspirador">Inspirador</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="nivelDetalhe">Nível de Detalhe</label>
                  <select
                    id="nivelDetalhe"
                    value={formData.nivelDetalhe}
                    onChange={(e) => handleInputChange('nivelDetalhe', e.target.value)}
                  >
                    <option value="basico">Básico</option>
                    <option value="medio">Médio</option>
                    <option value="detalhado">Detalhado</option>
                    <option value="extremamente-detalhado">Extremamente Detalhado</option>
                  </select>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="question-section">
                <h2>Características do Conteúdo</h2>
                <p>Selecione as características que você deseja no resultado.</p>

                <div className="form-group">
                  <label>Características Desejadas * (selecione pelo menos uma)</label>
                  <div className="checkbox-group">
                    {[
                      'Criativo e inovador',
                      'Baseado em dados e fatos',
                      'Exemplos práticos',
                      'Passo a passo detalhado',
                      'Comparações e analogias',
                      'Referências e citações',
                      'Casos de uso reais',
                      'Melhores práticas',
                      'Evitar jargões técnicos',
                      'Incluir diagramas (descritos)',
                      'Foco em aplicação prática',
                      'Perspectiva crítica'
                    ].map((car) => (
                      <div
                        key={car}
                        className={`checkbox-item ${
                          formData.caracteristicas.includes(car) ? 'checked' : ''
                        }`}
                        onClick={() => handleCheckboxChange(car)}
                      >
                        <input
                          type="checkbox"
                          checked={formData.caracteristicas.includes(car)}
                          onChange={() => {}}
                        />
                        {car}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="idioma">Idioma de Saída</label>
                  <select
                    id="idioma"
                    value={formData.idioma}
                    onChange={(e) => handleInputChange('idioma', e.target.value)}
                  >
                    <option value="portugues">Português</option>
                    <option value="ingles">Inglês</option>
                    <option value="espanhol">Espanhol</option>
                    <option value="frances">Francês</option>
                  </select>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="question-section">
                <h2>Contexto e Restrições</h2>
                <p>Forneça informações adicionais para refinar o prompt.</p>

                <div className="form-group">
                  <label htmlFor="contexto">Contexto Adicional *</label>
                  <textarea
                    id="contexto"
                    value={formData.contexto}
                    onChange={(e) => handleInputChange('contexto', e.target.value)}
                    placeholder="Ex: Este conteúdo será usado em um curso online. Os alunos já têm conhecimento básico de programação..."
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="restricoes">Restrições e Limitações (opcional)</label>
                  <textarea
                    id="restricoes"
                    value={formData.restricoes}
                    onChange={(e) => handleInputChange('restricoes', e.target.value)}
                    placeholder="Ex: Não usar frameworks específicos, manter entre 1000-1500 palavras, evitar conceitos matemáticos complexos..."
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="exemplos">Exemplos de Referência (opcional)</label>
                  <textarea
                    id="exemplos"
                    value={formData.exemplos}
                    onChange={(e) => handleInputChange('exemplos', e.target.value)}
                    placeholder="Ex: Usar estilo similar ao blog X, incluir exemplos como Y..."
                  />
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="question-section">
                <h2>Revisão Final</h2>
                <p>Confira todas as informações antes de gerar o prompt.</p>

                <div className="summary-section">
                  <h3>Resumo das Configurações</h3>

                  <div className="summary-item">
                    <strong>Objetivo:</strong>
                    <span>{formData.objetivo}</span>
                  </div>

                  <div className="summary-item">
                    <strong>Audiência:</strong>
                    <span>{formData.audiencia}</span>
                  </div>

                  <div className="summary-item">
                    <strong>Tom:</strong>
                    <span>{formData.tom}</span>
                  </div>

                  <div className="summary-item">
                    <strong>Formato:</strong>
                    <span>{formData.formato}</span>
                  </div>

                  <div className="summary-item">
                    <strong>Nível de Detalhe:</strong>
                    <span>{formData.nivelDetalhe}</span>
                  </div>

                  <div className="summary-item">
                    <strong>Características:</strong>
                    <span>{formData.caracteristicas.join(', ')}</span>
                  </div>

                  <div className="summary-item">
                    <strong>Contexto:</strong>
                    <span>{formData.contexto}</span>
                  </div>

                  {formData.restricoes && (
                    <div className="summary-item">
                      <strong>Restrições:</strong>
                      <span>{formData.restricoes}</span>
                    </div>
                  )}

                  {formData.exemplos && (
                    <div className="summary-item">
                      <strong>Exemplos:</strong>
                      <span>{formData.exemplos}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="button-group">
              <button
                className="btn-secondary"
                onClick={prevStep}
                disabled={currentStep === 0}
              >
                ← Voltar
              </button>
              <button
                className="btn-primary"
                onClick={nextStep}
                disabled={!isStepValid()}
              >
                {currentStep === steps.length - 1 ? '✨ Gerar Prompt' : 'Próximo →'}
              </button>
            </div>
          </>
        ) : (
          <div className="result-section">
            <h3>🎉 Seu Prompt Complexo foi Gerado!</h3>
            <div className="prompt-output">{generatedPrompt}</div>
            <div className="action-buttons">
              <button className="btn-copy" onClick={copyToClipboard}>
                📋 Copiar Prompt
              </button>
              <button className="btn-download" onClick={downloadPrompt}>
                💾 Baixar Prompt
              </button>
              <button className="btn-restart" onClick={restart}>
                🔄 Criar Novo Prompt
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
