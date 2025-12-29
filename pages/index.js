import { useState } from 'react';
import Head from 'next/head';

export default function Home() {
  const [activeSection, setActiveSection] = useState(null);

  const sections = [
    {
      id: 'hechos',
      title: '1. Hechos del Caso',
      description: 'Exposición clara y cronológica de los acontecimientos',
      content: [
        'Descripción detallada de los acontecimientos relevantes',
        'Orden cronológico de los hechos',
        'Identificación de las partes involucradas',
        'Contexto fáctico necesario para comprender el caso',
        'Pruebas y evidencias relevantes',
        'Fechas, lugares y circunstancias importantes'
      ]
    },
    {
      id: 'marco',
      title: '2. Marco Jurídico Aplicable',
      description: 'Leyes, normas y regulaciones pertinentes',
      content: [
        'Constitución Nacional y tratados internacionales',
        'Leyes nacionales aplicables',
        'Decretos y reglamentos',
        'Jurisprudencia relevante',
        'Doctrina legal autorizada',
        'Normativa local o sectorial específica'
      ]
    },
    {
      id: 'cuestion',
      title: '3. Cuestión Jurídica',
      description: 'Problema legal a resolver',
      content: [
        'Identificación precisa del problema jurídico',
        'Planteamiento de las preguntas legales específicas',
        'Delimitación del alcance del análisis',
        'Controversias o conflictos normativos',
        'Derechos y obligaciones en disputa'
      ]
    },
    {
      id: 'analisis',
      title: '4. Análisis Legal',
      description: 'Evaluación jurídica profunda',
      content: [
        'Interpretación de las normas aplicables',
        'Aplicación de la ley a los hechos del caso',
        'Análisis de precedentes judiciales',
        'Evaluación de argumentos a favor y en contra',
        'Consideración de diferentes interpretaciones',
        'Ponderación de derechos en conflicto',
        'Análisis de elementos procesales relevantes'
      ]
    },
    {
      id: 'argumentacion',
      title: '5. Argumentación Jurídica',
      description: 'Desarrollo de razonamientos legales',
      content: [
        'Argumentos principales de cada posición',
        'Fundamentos constitucionales y legales',
        'Citación de jurisprudencia aplicable',
        'Referencias a doctrina legal',
        'Lógica jurídica y razonamiento deductivo',
        'Contra-argumentos y refutaciones'
      ]
    },
    {
      id: 'derecho-comparado',
      title: '6. Derecho Comparado (opcional)',
      description: 'Análisis de soluciones en otros sistemas jurídicos',
      content: [
        'Tratamiento en otros países o jurisdicciones',
        'Soluciones adoptadas en sistemas similares',
        'Tendencias internacionales',
        'Aplicabilidad al caso local'
      ]
    },
    {
      id: 'conclusion',
      title: '7. Conclusión',
      description: 'Síntesis y respuesta al problema planteado',
      content: [
        'Respuesta clara a la cuestión jurídica planteada',
        'Síntesis de los argumentos principales',
        'Posición jurídica fundamentada',
        'Interpretación legal recomendada',
        'Viabilidad de las pretensiones'
      ]
    },
    {
      id: 'recomendaciones',
      title: '8. Recomendaciones',
      description: 'Cursos de acción sugeridos',
      content: [
        'Acciones legales recomendadas',
        'Estrategia procesal sugerida',
        'Medidas preventivas o cautelares',
        'Alternativas de solución (negociación, mediación)',
        'Riesgos y oportunidades',
        'Próximos pasos a seguir'
      ]
    },
    {
      id: 'bibliografia',
      title: '9. Bibliografía y Referencias',
      description: 'Fuentes consultadas',
      content: [
        'Legislación citada con artículos específicos',
        'Jurisprudencia citada (tribunal, fecha, número)',
        'Doctrina y autores consultados',
        'Tratados y convenios internacionales',
        'Materiales complementarios'
      ]
    }
  ];

  return (
    <>
      <Head>
        <title>Elementos de un Análisis Legal</title>
        <meta name="description" content="Guía completa sobre los componentes esenciales de un análisis jurídico profesional" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="container">
        <header>
          <h1>📋 ¿Qué debe tener un Análisis Legal?</h1>
          <p className="subtitle">Guía completa de los elementos esenciales de un análisis jurídico profesional</p>
        </header>

        <div className="intro-box">
          <h2>🎯 Propósito del Análisis Legal</h2>
          <p>
            Un análisis legal es un documento que examina una situación desde la perspectiva jurídica,
            identificando problemas legales, aplicando normas pertinentes y proporcionando conclusiones
            fundamentadas. Es esencial para la toma de decisiones informadas en contextos legales.
          </p>
        </div>

        <div className="sections-grid">
          {sections.map((section) => (
            <div
              key={section.id}
              className={`section-card ${activeSection === section.id ? 'active' : ''}`}
              onClick={() => setActiveSection(activeSection === section.id ? null : section.id)}
            >
              <h3>{section.title}</h3>
              <p className="section-description">{section.description}</p>

              {activeSection === section.id && (
                <ul className="content-list">
                  {section.content.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              )}

              <button className="toggle-btn">
                {activeSection === section.id ? '▲ Ocultar' : '▼ Ver detalles'}
              </button>
            </div>
          ))}
        </div>

        <div className="tips-box">
          <h2>💡 Recomendaciones Adicionales</h2>
          <div className="tips-grid">
            <div className="tip">
              <h3>✓ Claridad y Precisión</h3>
              <p>Utilizar lenguaje jurídico apropiado pero comprensible, evitando ambigüedades.</p>
            </div>
            <div className="tip">
              <h3>✓ Objetividad</h3>
              <p>Presentar análisis equilibrado, considerando diferentes perspectivas legales.</p>
            </div>
            <div className="tip">
              <h3>✓ Fundamentación</h3>
              <p>Cada afirmación debe estar respaldada por normas, jurisprudencia o doctrina.</p>
            </div>
            <div className="tip">
              <h3>✓ Estructura Lógica</h3>
              <p>Seguir un orden coherente que facilite la comprensión del razonamiento.</p>
            </div>
            <div className="tip">
              <h3>✓ Actualización</h3>
              <p>Verificar la vigencia de las normas y la actualidad de la jurisprudencia citada.</p>
            </div>
            <div className="tip">
              <h3>✓ Exhaustividad</h3>
              <p>Abordar todos los aspectos relevantes sin omitir cuestiones importantes.</p>
            </div>
          </div>
        </div>

        <footer>
          <p>Herramienta educativa sobre análisis jurídico profesional</p>
        </footer>
      </div>

      <style jsx>{`
        .container {
          min-height: 100vh;
          padding: 2rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        header {
          text-align: center;
          margin-bottom: 3rem;
          color: white;
        }

        h1 {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
        }

        .subtitle {
          font-size: 1.1rem;
          opacity: 0.95;
        }

        .intro-box {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          margin-bottom: 2rem;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }

        .intro-box h2 {
          color: #667eea;
          margin-bottom: 1rem;
        }

        .sections-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .section-card {
          background: white;
          padding: 1.5rem;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .section-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 6px 12px rgba(0,0,0,0.15);
        }

        .section-card.active {
          border: 2px solid #667eea;
        }

        .section-card h3 {
          color: #333;
          margin-bottom: 0.5rem;
          font-size: 1.2rem;
        }

        .section-description {
          color: #666;
          font-size: 0.95rem;
          margin-bottom: 1rem;
        }

        .content-list {
          margin: 1rem 0;
          padding-left: 1.5rem;
          border-left: 3px solid #667eea;
        }

        .content-list li {
          margin: 0.5rem 0;
          color: #444;
          line-height: 1.6;
        }

        .toggle-btn {
          background: #667eea;
          color: white;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 6px;
          cursor: pointer;
          font-size: 0.9rem;
          width: 100%;
          margin-top: 1rem;
          transition: background 0.3s ease;
        }

        .toggle-btn:hover {
          background: #5568d3;
        }

        .tips-box {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          margin-bottom: 2rem;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }

        .tips-box h2 {
          color: #667eea;
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .tips-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
        }

        .tip {
          padding: 1rem;
          border-left: 4px solid #667eea;
          background: #f8f9ff;
          border-radius: 6px;
        }

        .tip h3 {
          color: #667eea;
          margin-bottom: 0.5rem;
          font-size: 1rem;
        }

        .tip p {
          color: #555;
          font-size: 0.9rem;
          line-height: 1.6;
        }

        footer {
          text-align: center;
          color: white;
          padding: 2rem;
          opacity: 0.9;
        }

        @media (max-width: 768px) {
          .container {
            padding: 1rem;
          }

          h1 {
            font-size: 2rem;
          }

          .sections-grid {
            grid-template-columns: 1fr;
          }

          .tips-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <style jsx global>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          line-height: 1.6;
        }

        ul {
          list-style: none;
        }

        ul li::before {
          content: "• ";
          color: #667eea;
          font-weight: bold;
          display: inline-block;
          width: 1em;
          margin-left: -1em;
        }
      `}</style>
    </>
  );
}
