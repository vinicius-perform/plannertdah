import { CHECKOUT_BASIC_URL, CHECKOUT_PREMIUM_URL } from "./constants";

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF5EE] text-[#4A3C31] font-inter antialiased selection:bg-[#E76F51]/10 selection:text-[#E76F51] flex flex-col justify-between">
      {/* Container Principal */}
      <main className="flex-grow">
        
        {/* Header / Identidade Visual */}
        <div className="flex flex-col items-center pt-12 pb-6">
          <span className="text-4xl mb-2 filter drop-shadow-sm">💡</span>
          <span className="font-nunito font-black text-[#3D210F] text-lg tracking-wide uppercase">
            TDAH Productivo Kids
          </span>
          <span className="text-xs font-bold text-[#8C7A6B] uppercase tracking-wider mt-1">
            Contenido educativo para padres
          </span>
        </div>

        {/* Título Principal do Artigo */}
        <div className="text-center px-4 max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#3D210F] leading-tight tracking-tight mt-2 mb-4 font-nunito">
            TDAH y desempeño escolar:<br />cómo ayudar a tu hijo a aprender mejor
          </h1>
          <div className="text-xs md:text-sm font-bold text-[#C37843] mb-8 font-inter uppercase tracking-wide">
            Actualizado en 2026 · Lectura de 7 minutos
          </div>
        </div>

        {/* Texto Introdutório */}
        <div className="max-w-2xl mx-auto px-4 font-inter text-base md:text-lg leading-relaxed text-[#4A3C31] space-y-6">
          <p>
            Cuando un niño con TDAH empieza a bajar sus notas, olvida la tarea o parece no escuchar, la primera reacción de muchos padres es pensar que necesita más disciplina. Sin embargo, estudios de la Academia Americana de Pediatría muestran que el problema rara vez es la falta de esfuerzo, y casi siempre es la <span className="font-extrabold underline decoration-[#E76F51] decoration-2">falta de un sistema adaptado a su cerebro</span>.
          </p>
          <p>
            El TDAH (Trastorno por Déficit de Atención e Hiperactividad) afecta funciones ejecutivas como la organización, la memoria de trabajo, el control de impulsos y la gestión del tiempo. Todo esto se les exige constantemente dentro del salón de clases. Sin el apoyo adecuado, estos niños entran en un ciclo de frustración que confunde una dificultad neurológica con "falta de voluntad".
          </p>
          <p>
            Este guía reúne lo que investigadores y neuropsicopedagogos recomiendan para mamás y papás que quieren apoyar el desempeño escolar de su hijo con TDAH — sin gritos, sin castigos y sin etiquetar al niño como "un problema".
          </p>
        </div>

        {/* Seção 1: Sinais por Idade */}
        <section className="max-w-4xl mx-auto px-4 py-12 mt-4">
          <h2 className="text-2xl md:text-3xl font-black text-[#3D210F] text-center mb-8 font-nunito">
            Señales de dificultad escolar según la edad
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* 4 a 6 anos */}
            <div className="bg-white border border-[#F3EBE1] rounded-3xl p-6 shadow-[0_4px_12px_rgba(61,33,15,0.02)] flex flex-col hover:shadow-[0_8px_24px_rgba(61,33,15,0.05)] transition-all duration-300">
              <div className="mb-4">
                <span className="inline-block px-3 py-1 rounded-full bg-[#FDF2E9] text-[#E07A5F] text-xs font-black uppercase tracking-wider">
                  4 a 6 años
                </span>
                <h3 className="text-lg font-black text-[#3D210F] mt-2 font-nunito">Preescolar</h3>
              </div>
              <ul className="space-y-3 font-inter text-sm text-[#615247] font-semibold">
                <li className="flex items-start gap-2">
                  <span className="text-[#E07A5F] font-bold mt-0.5">•</span>
                  <span>No logra escuchar historias hasta el final</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E07A5F] font-bold mt-0.5">•</span>
                  <span>Cambia de actividad cada pocos minutos</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E07A5F] font-bold mt-0.5">•</span>
                  <span>Tiene dificultad para seguir reglas de juegos sencillos</span>
                </li>
              </ul>
            </div>

            {/* 7 a 10 anos */}
            <div className="bg-white border border-[#F3EBE1] rounded-3xl p-6 shadow-[0_4px_12px_rgba(61,33,15,0.02)] flex flex-col hover:shadow-[0_8px_24px_rgba(61,33,15,0.05)] transition-all duration-300">
              <div className="mb-4">
                <span className="inline-block px-3 py-1 rounded-full bg-[#FDF2E9] text-[#E07A5F] text-xs font-black uppercase tracking-wider">
                  7 a 10 años
                </span>
                <h3 className="text-lg font-black text-[#3D210F] mt-2 font-nunito">Primaria</h3>
              </div>
              <ul className="space-y-3 font-inter text-sm text-[#615247] font-semibold">
                <li className="flex items-start gap-2">
                  <span className="text-[#E07A5F] font-bold mt-0.5">•</span>
                  <span>Olvida sus materiales en casa o en el colegio</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E07A5F] font-bold mt-0.5">•</span>
                  <span>Toma mucho más tiempo que sus compañeros para hacer la tarea</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E07A5F] font-bold mt-0.5">•</span>
                  <span>Letra desorganizada y cuadernos desordenados</span>
                </li>
              </ul>
            </div>

            {/* 11 a 14 anos */}
            <div className="bg-white border border-[#F3EBE1] rounded-3xl p-6 shadow-[0_4px_12px_rgba(61,33,15,0.02)] flex flex-col hover:shadow-[0_8px_24px_rgba(61,33,15,0.05)] transition-all duration-300">
              <div className="mb-4">
                <span className="inline-block px-3 py-1 rounded-full bg-[#FDF2E9] text-[#E07A5F] text-xs font-black uppercase tracking-wider">
                  11 a 14 años
                </span>
                <h3 className="text-lg font-black text-[#3D210F] mt-2 font-nunito">Preadolescencia</h3>
              </div>
              <ul className="space-y-3 font-inter text-sm text-[#615247] font-semibold">
                <li className="flex items-start gap-2">
                  <span className="text-[#E07A5F] font-bold mt-0.5">•</span>
                  <span>Sus notas bajan aunque entienda la materia</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E07A5F] font-bold mt-0.5">•</span>
                  <span>No puede estudiar solo para las evaluaciones</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E07A5F] font-bold mt-0.5">•</span>
                  <span>Conflictos frecuentes con los profesores</span>
                </li>
              </ul>
            </div>

          </div>
        </section>

        {/* Seção 2: Sinais de atenção */}
        <section className="max-w-2xl mx-auto px-4 py-8">
          <h2 className="text-2xl md:text-3xl font-black text-[#3D210F] text-center mb-4 font-nunito">
            Señales de alerta que merecen atención
          </h2>
          <p className="text-center font-inter text-sm md:text-base text-[#615247] mb-8 max-w-xl mx-auto leading-relaxed">
            Los niños con TDAH no "eligen" ignorar las instrucciones. Tienen un cerebro que procesa la información de forma diferente. Presta atención si notas:
          </p>

          <div className="space-y-3">
            {[
              "Dificultad para mantener la concentración en tareas que requieren esfuerzo mental",
              "Olvida compromisos, materiales e instrucciones recién dadas",
              "No termina lo que empieza — incluso las cosas que le gustan",
              "Se distrae con cualquier ruido, movimiento o sus propios pensamientos",
              "Parece \"no escuchar\" cuando se le habla directamente",
              "Reacciona de forma intensa ante pequeñas frustraciones o cambios de rutina",
              "Tiene un sueño inquieto, le cuesta quedarse dormido o se despierta varias veces"
            ].map((item, index) => (
              <div key={index} className="bg-white border border-[#F3EBE1] rounded-2xl p-4 flex items-start gap-3 shadow-[0_2px_8px_rgba(61,33,15,0.01)] hover:shadow-[0_4px_16px_rgba(61,33,15,0.03)] transition-all duration-300">
                <span className="text-[#E76F51] font-bold text-lg shrink-0 mt-0.5">✓</span>
                <span className="font-inter text-sm md:text-base text-[#4A3C31] font-semibold leading-relaxed">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Banner de Destaque Intermediário */}
        <section className="max-w-3xl mx-auto px-4 py-8">
          <div className="bg-[#FFF9F2] border border-[#FBE3CC] rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-[0_4px_16px_rgba(231,111,81,0.03)]">
            <div className="flex items-start gap-4">
              <span className="text-3xl shrink-0 mt-1 filter drop-shadow-xs">📖</span>
              <div>
                <h3 className="font-nunito font-black text-[#3D210F] text-base md:text-lg">
                  ¿Quieres un material práctico para aplicar todo esto?
                </h3>
                <p className="font-inter text-sm text-[#615247] mt-1 leading-relaxed">
                  Hemos preparado un kit completo para ayudarte a poner en práctica estas estrategias desde el primer día. Tendrás acceso a materiales listos para imprimir que facilitan la organización de la rutina, el apoyo escolar y el desarrollo de la autonomía de tu hijo.
                </p>
              </div>
            </div>
            <a
              href="#offer-section"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("offer-section")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center justify-center bg-[#E76F51] hover:bg-[#D55C3F] active:scale-95 text-white font-extrabold text-sm px-6 py-3.5 rounded-xl transition-all shadow-md shrink-0 cursor-pointer w-full md:w-auto hover:shadow-lg"
            >
              Ver el Kit Completo →
            </a>
          </div>
        </section>

        {/* Seção 3: 6 estratégias */}
        <section className="max-w-2xl mx-auto px-4 py-12">
          <h2 className="text-2xl md:text-3xl font-black text-[#3D210F] text-center mb-8 font-nunito">
            6 estrategias para dar apoyo en casa
          </h2>

          <div className="space-y-4">
            {[
              {
                num: 1,
                title: "Crea una rutina visual",
                desc: "Los niños con TDAH necesitan ver lo que va a pasar. Usa un tablero con horarios, tareas and símbolos. Lo que está en papel libera espacio en su cerebro para concentrarse en lo que importa."
              },
              {
                num: 2,
                title: "Divide las tareas en micropasos",
                desc: "Decir \"haz la tarea\" es demasiado abstracto. \"Abre el cuaderno, lee la pregunta, escribe la respuesta\" es ejecutable. Divide todo en acciones pequeñas."
              },
              {
                num: 3,
                title: "Usa el método de los 25 minutos",
                desc: "Pomodoro infantil: 25 minutos de concentración + 5 de descanso. El cerebro con TDAH responde mejor a periodos cortos que a largas jornadas de estudio."
              },
              {
                num: 4,
                title: "Refuerza el progreso, no el resultado",
                desc: "En lugar de decir \"sacaste buena nota, felicitaciones\", di \"te sentaste y lo hiciste sin rendirte, eso es lo que cuenta\". El cerebro con TDAH necesita retroalimentación sobre el proceso."
              },
              {
                num: 5,
                title: "Reduce las distracciones en el lugar de estudio",
                desc: "Retira el celular, la televisión y los juguetes de la mesa. Si ayuda, usa audífonos con música instrumental. El cerebro con TDAH no filtra el ruido ambiental — tú debes filtrarlo por él."
              },
              {
                num: 6,
                title: "Mantén una comunicación directa con el colegio",
                desc: "Acuerda con el profesor una señal discreta (como un toque en la mesa) cuando note dispersión. Y pide un control de tareas compartido — no dependas solo de lo que tu hijo recuerde."
              }
            ].map((strat) => (
              <div key={strat.num} className="bg-white border border-[#F3EBE1] rounded-2xl p-5 md:p-6 flex items-start gap-4 shadow-[0_2px_8px_rgba(61,33,15,0.01)] hover:shadow-[0_6px_18px_rgba(61,33,15,0.04)] transition-all duration-300">
                <div className="w-10 h-10 rounded-full bg-[#FDF2E9] text-[#E07A5F] font-extrabold flex items-center justify-center shrink-0 text-base md:text-lg">
                  {strat.num}
                </div>
                <div>
                  <h3 className="font-nunito font-black text-[#3D210F] text-base md:text-lg mb-1">
                    {strat.title}
                  </h3>
                  <p className="font-inter text-sm md:text-base text-[#615247] leading-relaxed">
                    {strat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Seção 4: Quando procurar profissional */}
        <section className="max-w-2xl mx-auto px-4 py-8">
          <h2 className="text-2xl md:text-3xl font-black text-[#3D210F] text-center mb-4 font-nunito">
            Cuándo es momento de buscar ayuda profesional
          </h2>
          <p className="text-center font-inter text-sm md:text-base text-[#615247] mb-6 max-w-xl mx-auto leading-relaxed">
            Las estrategias en casa ayudan mucho, pero existen situaciones en que el apoio de un especialista es indispensable. Consulta con un neuropediatra, psiquiatra infantil o psicólogo escolar si notas:
          </p>

          <div className="bg-white border border-[#F3EBE1] rounded-3xl p-6 md:p-8 shadow-[0_4px_16px_rgba(61,33,15,0.02)]">
            <ul className="space-y-4">
              {[
                "Baja constante en las notas, incluso con apoyo en casa",
                "Sufrimiento emocional del niño (tristeza, ansiedad, aislamiento)",
                "Conflictos sociales frecuentes en el colegio",
                "Comportamientos impulsivos o agresivos",
                "Sospecha de otras dificultades (ansiedad extrema, dislexia, trastorno oposicionista desafiante)"
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3 font-inter text-sm md:text-base text-[#4A3C31] font-semibold leading-relaxed pb-3 border-b border-[#FAF5EE] last:border-b-0 last:pb-0">
                  <span className="text-[#E76F51] font-bold text-lg shrink-0 leading-none">→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Seção 5: Apresentação dos Materiais (Caixa Laranja) */}
        <section id="offer-section" className="max-w-3xl mx-auto px-4 py-16">
          <div className="bg-gradient-to-br from-[#E76F51] to-[#F4A261] rounded-3xl p-8 md:p-12 text-center text-white shadow-xl relative overflow-hidden">
            {/* Elementos flutuantes abstratos */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

            <span className="inline-block bg-white/20 border border-white/30 text-white font-extrabold text-[10px] md:text-xs px-4 py-1.5 rounded-full uppercase tracking-wider mb-6">
              Material exclusivo
            </span>

            <h2 className="text-2xl md:text-4xl font-black leading-tight tracking-tight mb-4 font-nunito">
              Aprende las estrategias y aplícalas<br />en casa hoy mismo
            </h2>

            <p className="text-white/95 text-sm md:text-base max-w-xl mx-auto mb-8 font-medium leading-relaxed font-inter">
              Adquiere nuestro kit de organización completo y estructurado para ayudar a mamás, papás e hijos a superar los desafíos diarios con herramientas visuales efectivas.
            </p>

            {/* Grid dos Materiais do Kit */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto mb-8 font-inter">
              {[
                {
                  title: "Planner Inteligente para Niños con TDAH",
                  desc: "Material de organización diaria, semanal y de rutina visual con checklist escolar y sistema de recompensas."
                },
                {
                  title: "Guía Práctica para Padres",
                  desc: "Un material simple y directo para entender cómo aplicar la rutina, las recompensas y los apoyos diarios sin convertir cada tarea en una pelea."
                },
                {
                  title: "Plan de Estudios Adaptado para TDAH",
                  desc: "Un modelo práctico para dividir tareas, organizar deberes, preparar evaluaciones y ayudar al niño a estudiar en bloques más claros."
                },
                {
                  title: "50 Actividades para Estimular la Atención y la Concentración",
                  desc: "Actividades simples para trabajar foco, paciencia, memoria y seguimiento de instrucciones en casa."
                },
                {
                  title: "100 Frases Positivas para Motivar a tu Hijo",
                  desc: "Frases listas para reforzar el esfuerzo, motivar sin críticas y mejorar la comunicación diaria."
                },
                {
                  title: "Cuadro de Emociones Infantil para Imprimir",
                  desc: "Un recurso visual para que el niño pueda identificar y comunicar cómo se siente con más facilidad."
                }
              ].map((item, i) => (
                <div key={i} className="bg-white/10 border border-white/20 rounded-2xl p-4 flex gap-3 backdrop-blur-xs transition-all duration-300 hover:bg-white/15">
                  <span className="text-white text-lg font-black shrink-0 mt-0.5">✔</span>
                  <div>
                    <h4 className="font-extrabold text-white text-sm md:text-base leading-tight">
                      {item.title}
                    </h4>
                    <p className="text-white/85 text-xs md:text-sm mt-1 leading-normal font-medium">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Botão de Compra Rápida para scroll suave até as ofertas */}
            <div className="flex flex-col items-center">
              <a
                href="#pricing-section"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("pricing-section")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center w-full md:w-auto bg-white text-[#E76F51] hover:text-[#D55C3F] hover:bg-[#FFFDFB] active:scale-95 text-base md:text-lg font-black px-10 py-5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer"
              >
                Quero organizar la rutina de mi hijo →
              </a>
            </div>

            {/* Selos de Confiança */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 mt-8 text-xs font-bold text-white/95">
              <span className="flex items-center gap-1">
                <span>🔒</span> Compra 100% segura
              </span>
              <span className="hidden sm:inline text-white/30">|</span>
              <span className="flex items-center gap-1">
                <span>⚡</span> Acceso inmediato
              </span>
              <span className="hidden sm:inline text-white/30">|</span>
              <span className="flex items-center gap-1">
                <span>✅</span> Garantía de 7 días
              </span>
            </div>
          </div>
        </section>

        {/* Seção 6: Opções de Oferta (Pricing) */}
        <section id="pricing-section" className="max-w-4xl mx-auto px-4 py-12 border-t border-[#F3EBE1]">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-black text-[#3D210F] font-nunito">
              Elige la opción ideal para tu familia
            </h2>
            <p className="font-inter text-sm md:text-base text-[#615247] mt-2 max-w-xl mx-auto leading-relaxed">
              Empieza hoy a organizar la rutina de tu hijo con materiales prácticos, visuales y fáciles de aplicar en casa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-3xl mx-auto px-2">
            
            {/* Card Oferta Premium (Placed on the left, to appear first) */}
            <div className="bg-white border-2 border-[#E76F51] rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-[0_12px_32px_rgba(231,111,81,0.08)] md:scale-105 transition-all duration-300 relative overflow-hidden">
              
              {/* Selo Mais Vendida / Mejor Opción */}
              <div className="absolute top-0 right-0 bg-[#E76F51] text-white text-[9px] font-black uppercase tracking-wider px-4 py-1.5 rounded-bl-2xl flex items-center gap-1 font-inter">
                <span>⭐</span> MÁS ELEGIDO POR LOS PADRES
              </div>

              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#E76F51]/10 text-[#E76F51] text-[10px] font-black uppercase tracking-wider mb-4 font-inter">
                  Plan Premium
                </span>
                
                <h3 className="font-nunito font-black text-xl text-[#3D210F] leading-tight mb-2">
                  Kit Completo TDAH Productivo Kids
                </h3>
                
                <p className="font-inter text-xs md:text-sm text-[#615247] mb-6 leading-relaxed">
                  La opción más completa para aplicar las estrategias en casa, organizar los estudios y acompañar la rutina escolar de tu hijo con más claridad.
                </p>

                {/* Preço */}
                <div className="mb-6 text-[#E76F51] font-nunito">
                  <span className="text-sm font-bold align-super">US$</span>
                  <span className="text-4xl md:text-5xl font-black">9</span>
                  <span className="text-lg font-bold">,90</span>
                </div>

                {/* Lista de Recursos */}
                <ul className="space-y-3 border-t border-[#FAF5EE] pt-6 mb-8 font-inter text-xs md:text-sm text-[#4A3C31] font-semibold">
                  <li className="flex items-start gap-2 text-[#3D210F] font-bold">
                    <span className="text-[#E76F51]">✓</span>
                    <span>Incluye todo lo del Plan Básico</span>
                  </li>
                  {[
                    "Guía Práctica para Padres",
                    "Plan de Estudios Adaptado para TDAH",
                    "Bono 1: 50 Actividades para Estimular la Atención y la Concentración",
                    "Bono 2: 100 Frases Positivas para Motivar a tu Hijo",
                    "Bono 3: Cuadro de Emociones Infantil para Imprimir",
                    "Materiales descargables",
                    "Acceso de por vida"
                  ].map((inc, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#E76F51] font-bold">✓</span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={CHECKOUT_PREMIUM_URL}
                className="inline-flex items-center justify-center w-full bg-[#E76F51] hover:bg-[#D55C3F] active:scale-98 text-white font-black text-sm md:text-base py-4 rounded-2xl transition-all duration-200 cursor-pointer shadow-md hover:shadow-lg"
              >
                Quiero el Kit Completo
              </a>
            </div>

            {/* Card Oferta Básica (Placed on the right) */}
            <div className="bg-white border border-[#F3EBE1] rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-[0_4px_12px_rgba(61,33,15,0.01)] hover:shadow-[0_8px_24px_rgba(61,33,15,0.04)] transition-all duration-300 relative">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#FAF5EE] text-[#8C7A6B] text-[10px] font-black uppercase tracking-wider mb-4 font-inter">
                  Plan Básico
                </span>
                
                <h3 className="font-nunito font-black text-xl text-[#3D210F] leading-tight mb-2">
                  Planner Inteligente para Niños con TDAH
                </h3>
                
                <p className="font-inter text-xs md:text-sm text-[#615247] mb-6 leading-relaxed">
                  Ideal para empezar a organizar la rutina diaria de tu hijo con un sistema visual, simple y fácil de aplicar en casa.
                </p>

                {/* Preço */}
                <div className="mb-6 text-[#3D210F] font-nunito">
                  <span className="text-sm font-bold align-super">US$</span>
                  <span className="text-4xl md:text-5xl font-black">5</span>
                </div>

                {/* Lista de Recursos */}
                <ul className="space-y-3 border-t border-[#FAF5EE] pt-6 mb-8 font-inter text-xs md:text-sm text-[#4A3C31] font-semibold">
                  {[
                    "Planner diario",
                    "Planner semanal",
                    "Rutina visual",
                    "Checklist escolar",
                    "Sistema de recompensas",
                    "Material para imprimir",
                    "Acceso durante 1 año"
                  ].map((inc, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#E76F51] font-bold">✓</span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={CHECKOUT_BASIC_URL}
                className="inline-flex items-center justify-center w-full bg-[#FAF0E6] hover:bg-[#F2DFD0] active:scale-98 text-[#E07A5F] font-black text-sm md:text-base py-4 rounded-2xl transition-all duration-200 cursor-pointer shadow-xs"
              >
                Quiero el Plan Básico
              </a>
            </div>

          </div>

          {/* Destaques abaixo dos cards */}
          <div className="bg-[#FAF5EE] border border-[#F3EBE1] rounded-2xl p-4 md:p-6 mt-12 max-w-3xl mx-auto shadow-3xs font-inter text-[11px] md:text-xs text-[#8C7A6B] font-bold">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center items-center justify-center">
              <div className="flex flex-col md:flex-row items-center justify-center gap-1.5">
                <span>🔒</span>
                <span>Compra 100% segura</span>
              </div>
              <div className="flex flex-col md:flex-row items-center justify-center gap-1.5">
                <span>⚡</span>
                <span>Acceso inmediato</span>
              </div>
              <div className="flex flex-col md:flex-row items-center justify-center gap-1.5">
                <span>📄</span>
                <span>Materiales descargables</span>
              </div>
              <div className="flex flex-col md:flex-row items-center justify-center gap-1.5">
                <span>💻</span>
                <span>Listo para imprimir</span>
              </div>
              <div className="flex flex-col md:flex-row items-center justify-center gap-1.5 col-span-2 md:col-span-1">
                <span>📅</span>
                <span>Acceso de por vida o por 1 año</span>
              </div>
            </div>
          </div>
        </section>

        {/* Seção 7: Aviso Legal */}
        <section className="max-w-2xl mx-auto px-4 pb-8 mt-8">
          <div className="bg-white/40 border border-[#F3EBE1] rounded-2xl p-5 text-left shadow-3xs">
            <p className="text-[10px] md:text-xs text-[#8C7A6B] leading-relaxed font-medium font-inter">
              Aviso: Este contenido tiene un carácter exclusivamente informativo y educativo. No sustituye la consulta con un médico, psicólogo, psiquiatra infantil, neuropediatra u otro profesional de la salud. El diagnóstico de TDAH debe ser realizado por un especialista calificado, con base en una evaluación clínica completa.
            </p>
          </div>
        </section>

      </main>

      {/* Rodapé da Página */}
      <footer className="max-w-2xl mx-auto px-4 pt-4 pb-12 text-center text-xs text-[#8C7A6B] font-semibold space-y-3 border-t border-[#F3EBE1] w-full">
        <div className="flex items-center justify-center gap-1.5 text-[#3D210F] text-sm font-extrabold font-nunito">
          <span>💡</span>
          <span>TDAH Productivo Kids</span>
        </div>
        <p className="font-inter">
          © 2026 TDAH Productivo Kids · Contenido educativo para padres
        </p>
      </footer>

    </div>
  );
}
