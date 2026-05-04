export default function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* HERO */}
      <section className="bg-gradient-to-br from-white via-[var(--green-pale)] to-[var(--green-lighter)] py-16 sm:py-24 md:py-32 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0B0B0B] leading-tight mb-6">
            Transformamos profissionais da saúde em{" "}
            <span className="text-[var(--green-primary)]">autoridade digital</span> e agenda cheia
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-[#666666] mb-8 sm:mb-10 max-w-3xl mx-auto px-4">
            Estratégia completa para atrair pacientes todos os dias — com posicionamento, conteúdo e tráfego estruturado
          </p>
          <a
            href="https://wa.me/5579988109888?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20atrair%20mais%20pacientes.%0ADesejo%20receber%20meu%20diagn%C3%B3stico%20estrat%C3%A9gico%20gratuito.%0AMeu%20nome%20%C3%A9%3A%0AMeu%20instagram%3A%0AMinha%20%C3%A1rea%20da%20sa%C3%BAde%20%C3%A9%3A%0AHoje%20eu%20tenho%20dificuldade%20em%3A"
            className="inline-block w-full sm:w-auto bg-[var(--green-primary)] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-[var(--green-hover)] transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
          >
            Agendar diagnóstico estratégico gratuito
          </a>
        </div>
      </section>

      {/* PROBLEMA */}
      <section className="bg-[#F8F8F8] py-16 sm:py-20 md:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-center text-[#0B0B0B] mb-6">
            Se o seu digital não está trazendo pacientes, existe um motivo
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-center text-[#666666] mb-8 sm:mb-12 px-4">
            A maioria dos profissionais da saúde está presente no Instagram…<br className="hidden sm:block" />
            <strong className="text-[#0B0B0B]">mas não está posicionado.</strong>
          </p>
          <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-12">
            {[
              "Posta sem estratégia.",
              "Não comunica com clareza.",
              "Não gera confiança.",
              "E no final, continua dependendo apenas de indicação."
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-4 sm:p-5 border-l-4 border-[#E0E0E0] hover:border-[var(--green-primary)] transition-all duration-300 hover:translate-x-1"
              >
                <p className="text-base sm:text-lg font-medium text-[#0B0B0B]">{item}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-[var(--green-dark)] via-[var(--green-primary)] to-[var(--green-accent)] p-6 sm:p-8 rounded-lg text-center">
            <p className="text-lg sm:text-xl md:text-2xl font-bold text-white">
              O problema não é falta de conteúdo. <strong>É falta de direção.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* SOLUÇÃO (MÉTODO P.A.C.E.) */}
      <section className="bg-white py-16 sm:py-20 md:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-center text-[#0B0B0B] mb-4">
            Um método para transformar presença digital em pacientes
          </h2>
          <p className="text-lg sm:text-xl text-center text-[#666666] mb-12 sm:mb-16">Método P.A.C.E.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                letter: "P",
                title: "Posicionamento",
                description: "Definimos exatamente quem você atrai e como deve se comunicar",
                color: "var(--green-dark)"
              },
              {
                letter: "A",
                title: "Autoridade",
                description: "Criamos conteúdo que gera confiança e credibilidade",
                color: "var(--green-accent)"
              },
              {
                letter: "C",
                title: "Conteúdo",
                description: "Estratégia pensada para conexão e constância",
                color: "var(--green-primary)"
              },
              {
                letter: "E",
                title: "Escala",
                description: "Aplicamos tráfego pago e automação para gerar pacientes",
                color: "var(--green-medium)"
              }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-6 sm:p-8 bg-white border border-[#E0E0E0] rounded-lg hover:border-[var(--green-primary)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-5xl sm:text-6xl font-black mb-4" style={{ color: item.color }}>
                  {item.letter}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#0B0B0B] mb-3">{item.title}</h3>
                <p className="text-sm sm:text-base text-[#666666]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section className="bg-gradient-to-b from-[var(--green-pale)] to-white py-16 sm:py-20 md:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-center text-[#0B0B0B] mb-4">
            Tudo o que seu digital precisa, em um só lugar
          </h2>
          <p className="text-base sm:text-lg text-center text-[#666666] mb-8 sm:mb-12 px-4">
            Não trabalhamos com soluções isoladas.<br className="hidden sm:block" />
            Construímos uma estrutura completa para crescimento previsível.
          </p>

          <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-12">
            {[
              "Estratégia e posicionamento digital",
              "Gestão de conteúdo para Instagram",
              "Produção e direção criativa",
              "Tráfego pago (Meta Ads)",
              "Estrutura digital (sites e funis)",
              "Automação e atendimento"
            ].map((service, index) => (
              <div
                key={index}
                className="flex items-center gap-3 sm:gap-4 p-4 sm:p-5 bg-white rounded-lg hover:bg-[var(--green-lighter)] transition-all duration-300 hover:translate-x-1"
              >
                <div className="text-xl sm:text-2xl font-bold text-[var(--green-primary)] flex-shrink-0">✓</div>
                <div className="text-base sm:text-lg font-medium text-[#0B0B0B]">{service}</div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="#planos"
              className="inline-block w-full sm:w-auto bg-transparent text-[#0B0B0B] border-2 border-[#0B0B0B] px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-[#0B0B0B] hover:text-white transition-all duration-300 hover:-translate-y-0.5"
            >
              Ver planos
            </a>
          </div>
        </div>
      </section>

      {/* PLANOS */}
      <section id="planos" className="bg-[#F8F8F8] py-16 sm:py-20 md:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-center text-[#0B0B0B] mb-12 sm:mb-16">
            Escolha o plano ideal para você
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6">
            {/* ESSENCIAL */}
            <div className="bg-white p-8 rounded-lg border-2 border-[#E0E0E0] hover:border-[var(--green-primary)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col">
              <h3 className="text-lg font-bold text-[#0B0B0B] uppercase tracking-wide mb-2">Essencial</h3>
              <p className="text-sm text-[#666666] mb-6">Para quem precisa começar com estratégia</p>
              <div className="mb-8 pb-8 border-b border-[#E0E0E0]">
                <div className="text-xs uppercase text-[#666666] mb-2">A partir de</div>
                <div className="text-4xl font-extrabold text-[#0B0B0B]">R$ 697<span className="text-base font-medium text-[#666666]">/mês</span></div>
              </div>
              <ul className="space-y-3 mb-8 flex-grow">
                {[
                  "Diagnóstico completo do perfil",
                  "Definição de persona",
                  "Planejamento mensal",
                  "Roteiros estratégicos",
                  "Direcionamento de gravação",
                  "Otimização de perfil",
                  "8 vídeos gravados e editados"
                ].map((feature, idx) => (
                  <li key={idx} className="text-sm text-[#666666] pl-6 relative before:content-['✓'] before:absolute before:left-0 before:text-[var(--green-primary)] before:font-bold">
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="https://wa.me/5579988109888?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20atrair%20mais%20pacientes.%0AO%20plano%20escolhido%20foi%20o%20essencial.%0A%0AMeu%20nome%20%C3%A9%3A%0AMeu%20instagram%3A%0AMinha%20%C3%A1rea%20da%20sa%C3%BAde%20%C3%A9%3A%0AHoje%20eu%20tenho%20dificuldade%20em%3A"
                className="block text-center bg-transparent text-[#0B0B0B] border-2 border-[#0B0B0B] px-6 py-3 rounded-lg font-semibold hover:bg-[#0B0B0B] hover:text-white transition-all duration-300"
              >
                Contratar
              </a>
            </div>

            {/* AUTORIDADE (DESTAQUE) */}
           <div className="bg-white p-8 rounded-lg border-2 border-[#E0E0E0] hover:border-[var(--green-primary)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col">
              
              <h3 className="text-lg font-bold text-[#0B0B0B] uppercase tracking-wide mb-2">Autoridade</h3>
              <p className="text-sm text-[#666666] mb-6">Para quem quer crescer e se posicionar</p>
              <div className="mb-8 pb-8 border-b border-[#E0E0E0]">
                <div className="text-xs uppercase text-[#666666] mb-2">A partir de</div>
                <div className="text-4xl font-extrabold text-[#0B0B0B]">R$ 997<span className="text-base font-medium text-[#666666]">/mês</span></div>
              </div>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="text-sm font-bold text-[#0B0B0B]">Tudo do Essencial +</li>
                {[
                  "+5 vídeos gravados e editados",
                  "Gestão de conteúdo",
                  "Direção criativa com foco em autoridade e conexão",
                  "Estratégia de comunicação",
                  "Otimização de perfil (bio, destaques, identidade visual)"
                ].map((feature, idx) => (
                  <li key={idx} className="text-sm text-[#666666] pl-6 relative before:content-['✓'] before:absolute before:left-0 before:text-[var(--green-primary)] before:font-bold">
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="https://wa.me/5579988109888?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20atrair%20mais%20pacientes.%0AO%20plano%20escolhido%20foi%20o%20autoridade.%0A%0AMeu%20nome%20%C3%A9%3A%0AMeu%20instagram%3A%0AMinha%20%C3%A1rea%20da%20sa%C3%BAde%20%C3%A9%3A%0AHoje%20eu%20tenho%20dificuldade%20em%3A"
                className="block text-center bg-transparent text-[#0B0B0B] border-2 border-[#0B0B0B] px-6 py-3 rounded-lg font-semibold hover:bg-[#0B0B0B] hover:text-white transition-all duration-300"
              >
                Contratar
              </a>
            </div>

            {/* PERFORMANCE */}
           <div className="bg-white p-8 rounded-lg border-4 border-[var(--green-primary)] relative md:scale-105 md:hover:scale-110 transition-all duration-300 hover:shadow-2xl flex flex-col">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--green-primary)] text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide whitespace-nowrap">
                Mais Contratado
              </div>
              <h3 className="text-lg font-bold text-[#0B0B0B] uppercase tracking-wide mb-2">Performance</h3>
              <p className="text-sm text-[#666666] mb-6">Para quem quer pacientes todos os dias</p>
              <div className="mb-8 pb-8 border-b border-[#E0E0E0]">
                <div className="text-xs uppercase text-[#666666] mb-2">A partir de</div>
                <div className="text-4xl font-extrabold text-[#0B0B0B]">R$ 1.697<span className="text-base font-medium text-[#666666]">/mês</span></div>
              </div>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="text-sm font-bold text-[#0B0B0B]">Tudo do Autoridade +</li>
                {[
                  "+5 vídeos gravados e editados",
                  "Gestão de tráfego pago",
                  "Campanhas de conversão",
                  "Segmentação estratégica de público alvo",
                  "Análise e otimização de resultados"
                ].map((feature, idx) => (
                  <li key={idx} className="text-sm text-[#666666] pl-6 relative before:content-['✓'] before:absolute before:left-0 before:text-[var(--green-primary)] before:font-bold">
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="https://wa.me/5579988109888?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20atrair%20mais%20pacientes.%0AO%20plano%20escolhido%20foi%20o%20performace.%0A%0AMeu%20nome%20%C3%A9%3A%0AMeu%20instagram%3A%0AMinha%20%C3%A1rea%20da%20sa%C3%BAde%20%C3%A9%3A%0AHoje%20eu%20tenho%20dificuldade%20em%3A"
                className="block text-center bg-[var(--green-primary)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[var(--green-hover)] transition-all duration-300 hover:shadow-lg"
              >
                Contratar
              </a>
            </div>

            {/* FULL DIGITAL */}
            <div className="bg-white p-8 rounded-lg border-2 border-[#E0E0E0] hover:border-[var(--green-primary)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col">
              <h3 className="text-lg font-bold text-[#0B0B0B] uppercase tracking-wide mb-2">Full Digital</h3>
              <p className="text-sm text-[#666666] mb-6">Para quem quer estrutura completa e escala</p>
              <div className="mb-8 pb-8 border-b border-[#E0E0E0]">
                <div className="text-4xl font-extrabold text-[#0B0B0B]">R$ 2.397</div>
              </div>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="text-sm font-bold text-[#0B0B0B]">Tudo incluso +</li>
                {[
                  "+5 vídeos gravados e editados",
                  "Criação de site e/ou landing page",
                  "Estruturação de funil",
                  "Configuração e otimização Google Meu Negócio",
                  "Automação WhatsApp e Instagram",
                  "Otimização do fluxo de atendimento",
                  "Scripts de atendimento",
                  "Configuração e otimização do Whatsapp Business"
                ].map((feature, idx) => (
                  <li key={idx} className="text-sm text-[#666666] pl-6 relative before:content-['✓'] before:absolute before:left-0 before:text-[var(--green-primary)] before:font-bold">
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="https://wa.me/5579988109888?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20atrair%20mais%20pacientes.%0AO%20plano%20escolhido%20foi%20o%20Full%20Digital.%0A%0AMeu%20nome%20%C3%A9%3A%0AMeu%20instagram%3A%0AMinha%20%C3%A1rea%20da%20sa%C3%BAde%20%C3%A9%3A%0AHoje%20eu%20tenho%20dificuldade%20em%3A"
                className="block text-center bg-transparent text-[#0B0B0B] border-2 border-[#0B0B0B] px-6 py-3 rounded-lg font-semibold hover:bg-[#0B0B0B] hover:text-white transition-all duration-300"
              >
                Solicitar orçamento
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* DIFERENCIAL */}
      <section className="bg-gradient-to-br from-[var(--green-dark)] via-[var(--green-primary)] to-[var(--green-accent)] py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center text-white mb-4">
            Você não precisa de mais posts. Precisa de estratégia.
          </h2>
          <p className="text-lg text-center text-white/90 mb-12">
            Nosso foco não é estética isolada.<br />
            <strong className="text-white">É resultado.</strong>
          </p>

          <div className="space-y-4">
            {[
              "Comunicação pensada para conversão",
              "Estratégia específica para área da saúde",
              "Conteúdo com intenção clara",
              "Integração entre marketing e atendimento"
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 sm:gap-4 p-4 sm:p-5 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-all duration-300"
              >
                <div className="text-xl sm:text-2xl font-bold text-white flex-shrink-0">→</div>
                <div className="text-base sm:text-lg font-medium text-white">{item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROVA */}
      <section className="bg-[#F8F8F8] py-16 sm:py-20 md:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-center text-[#0B0B0B] mb-4">
            Resultados reais
          </h2>
          <p className="text-base sm:text-lg text-center text-[#666666] mb-8 sm:mb-12 px-4">
            Profissionais que saíram do zero digital e hoje possuem presença forte e pacientes recorrentes.
          </p>

          <div className="bg-white rounded-lg p-4 sm:p-6 md:p-8 shadow-lg max-w-xs sm:max-w-sm mx-auto">
            <img
              src="/public/image.png"
              alt="Perfil profissional de saúde no Instagram mostrando resultados"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-gradient-to-r from-[var(--green-dark)] via-[var(--green-primary)] to-[var(--green-accent)] py-16 sm:py-20 md:py-24 px-4 sm:px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6">
            Seu digital pode ser sua principal fonte de pacientes
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-white/90 mb-8 sm:mb-10 px-4">
            Se você quer parar de depender de indicação<br className="hidden sm:block" />
            e construir uma presença que gera resultados todos os dias…
          </p>
          <a
            href="https://wa.me/5579988109888?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20atrair%20mais%20pacientes.%0A%0AMeu%20nome%20%C3%A9%3A%0AMeu%20instagram%3A%0AMinha%20%C3%A1rea%20da%20sa%C3%BAde%20%C3%A9%3A%0AHoje%20eu%20tenho%20dificuldade%20em%3A"
            className="inline-block w-full sm:w-auto bg-white text-[#0B0B0B] px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-[#F8F8F8] transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
          >
            Agendar diagnóstico estratégico
          </a>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-[#0B0B0B] py-12 sm:py-16 px-4 sm:px-6 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 mb-6">
            <a href="https://www.instagram.com/millena_fontes/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--green-primary)] transition-colors duration-300 font-medium">
              Instagram
            </a>
            <a href="https://wa.me/5579988109888?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20atrair%20mais%20pacientes.%0A%0AMeu%20nome%20%C3%A9%3A%0AMeu%20instagram%3A%0AMinha%20%C3%A1rea%20da%20sa%C3%BAde%20%C3%A9%3A%0AHoje%20eu%20tenho%20dificuldade%20em%3A" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--green-primary)] transition-colors duration-300 font-medium">
              WhatsApp
            </a>
          </div>
          <p className="text-white/70 text-sm mb-3">© 2024 Todos os direitos reservados</p>
          <p className="text-[var(--green-primary)] font-semibold text-sm sm:text-base">Seu digital precisa trabalhar por você</p>
        </div>
      </footer>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/5579988109888?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20atrair%20mais%20pacientes.%0A%0AMeu%20nome%20%C3%A9%3A%0AMeu%20instagram%3A%0AMinha%20%C3%A1rea%20da%20sa%C3%BAde%20%C3%A9%3A%0AHoje%20eu%20tenho%20dificuldade%20em%3A"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bg-[#25D366] w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform duration-300 z-50"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="currentColor"/>
        </svg>
      </a>
    </div>
  );
}
