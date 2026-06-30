import { useState } from "react";

type TabType = "capa" | "rotina" | "checklist" | "recompensas" | "emocional";

export default function MockupPlanner() {
  const [activeTab, setActiveTab] = useState<TabType>("capa");
  const [checkedRoutine, setCheckedRoutine] = useState<Record<string, boolean>>({
    bed: true,
    teeth: true,
    homework: false,
    toys: false,
  });
  const [checkedSchool, setCheckedSchool] = useState<Record<string, boolean>>({
    books: true,
    pencilCase: true,
    water: false,
    homeworkBag: true,
  });
  const [stars, setStars] = useState<Record<string, number>>({
    bed: 3,
    homework: 4,
    teeth: 5,
  });
  const [feeling, setFeeling] = useState<string | null>("feliz");

  const toggleRoutine = (key: string) => {
    setCheckedRoutine((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleSchool = (key: string) => {
    setCheckedSchool((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const setRewardStar = (key: string, rating: number) => {
    setStars((prev) => ({ ...prev, [key]: rating }));
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-white rounded-3xl shadow-xl border-4 border-accent-yellow/40 overflow-hidden flex flex-col transition-all duration-300 hover:shadow-2xl">
      {/* Tabs Menu */}
      <div className="bg-brand-creme-dark p-2 flex flex-wrap gap-1 border-b border-orange-100 justify-center">
        {(
          [
            { id: "capa", label: "✨ Portada" },
            { id: "rotina", label: "📅 Rutina" },
            { id: "checklist", label: "🎒 Maleta" },
            { id: "recompensas", label: "🏆 Estrellas" },
            { id: "emocional", label: "❤️ Emociones" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-1.5 rounded-full text-xs md:text-sm font-semibold transition-all duration-200 cursor-pointer ${
              activeTab === tab.id
                ? "bg-primary text-white shadow-md scale-105"
                : "text-brand-slate hover:bg-orange-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Screen / Content Sheet */}
      <div className="p-6 md:p-8 flex-1 min-h-[360px] flex flex-col justify-between bg-[#FDFBF7] relative select-none">
        {/* Background decorative sheet lines */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#F26419_1px,transparent_1px)] [background-size:16px_16px]"></div>

        {activeTab === "capa" && (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-6 relative z-10">
            <div className="w-24 h-24 bg-primary rounded-2xl flex items-center justify-center shadow-lg transform rotate-3 animate-float mb-6">
              <span className="text-5xl">💡</span>
            </div>
            <h3 className="text-3xl font-black text-primary tracking-tight leading-tight">
              TDAH
              <br />
              <span className="text-accent-yellow">PRODUCTIVO</span>
              <br />
              <span className="text-brand-slate text-2xl font-bold">KIDS</span>
            </h3>
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-accent-green bg-green-50 border border-green-200 px-3 py-1 rounded-full">
              ★ Material Digital para Imprimir ★
            </p>
            <p className="mt-3 text-sm text-gray-500 max-w-xs">
              El sistema visual de rutina, tareas y recompensas que calma la mente y fomenta la autonomía.
            </p>
          </div>
        )}

        {activeTab === "rotina" && (
          <div className="flex-1 flex flex-col relative z-10">
            <div className="flex justify-between items-center mb-4 border-b border-orange-100 pb-2">
              <div>
                <h4 className="text-lg font-black text-brand-slate">📅 Mi Rutina Diaria</h4>
                <p className="text-xs text-gray-500">Mira qué hacer hoy, paso a paso</p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 bg-primary/10 text-primary rounded-full">
                Mañana / Tarde
              </span>
            </div>

            <div className="space-y-3 flex-1 justify-center flex flex-col">
              {(
                [
                  { id: "bed", icon: "🛏️", label: "Tender mi cama" },
                  { id: "teeth", icon: "🪥", label: "Cepillarme los dientes" },
                  { id: "homework", icon: "📝", label: "Hacer la tarea" },
                  { id: "toys", icon: "🧸", label: "Organizar mis juguetes" },
                ] as const
              ).map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleRoutine(item.id)}
                  className={`flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-all ${
                    checkedRoutine[item.id]
                      ? "bg-green-50/70 border-accent-green/30 text-gray-500 line-through"
                      : "bg-white border-orange-100 hover:border-primary/30"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{item.icon}</span>
                    <span className="text-sm font-semibold text-brand-slate">{item.label}</span>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all ${
                      checkedRoutine[item.id]
                        ? "bg-accent-green border-accent-green text-white"
                        : "border-gray-300"
                    }`}
                  >
                    {checkedRoutine[item.id] && (
                      <svg className="w-3.5 h-3.5 stroke-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "checklist" && (
          <div className="flex-1 flex flex-col relative z-10">
            <div className="flex justify-between items-center mb-4 border-b border-orange-100 pb-2">
              <div>
                <h4 className="text-lg font-black text-brand-slate">🎒 Checklist Escolar</h4>
                <p className="text-xs text-gray-500">¡Que no se te quede nada en la maleta hoy!</p>
              </div>
              <span className="text-2xl">🎒</span>
            </div>

            <div className="space-y-3 flex-1 justify-center flex flex-col">
              {(
                [
                  { id: "books", icon: "📚", label: "Libros y cuadernos del día" },
                  { id: "pencilCase", icon: "✏️", label: "Cartuchera completa" },
                  { id: "water", icon: "💧", label: "Termo de agua" },
                  { id: "homeworkBag", icon: "📁", label: "Tarea del colegio hecha" },
                ] as const
              ).map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleSchool(item.id)}
                  className={`flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-all ${
                    checkedSchool[item.id]
                      ? "bg-green-50/70 border-accent-green/30 text-gray-500 line-through"
                      : "bg-white border-orange-100 hover:border-primary/30"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{item.icon}</span>
                    <span className="text-sm font-semibold text-brand-slate">{item.label}</span>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all ${
                      checkedSchool[item.id]
                        ? "bg-accent-green border-accent-green text-white"
                        : "border-gray-300"
                    }`}
                  >
                    {checkedSchool[item.id] && (
                      <svg className="w-3.5 h-3.5 stroke-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "recompensas" && (
          <div className="flex-1 flex flex-col relative z-10">
            <div className="flex justify-between items-center mb-4 border-b border-orange-100 pb-2">
              <div>
                <h4 className="text-lg font-black text-brand-slate">🏆 Cuadro de Recompensas</h4>
                <p className="text-xs text-gray-500">¡Gana estrellas y obtén premios!</p>
              </div>
              <span className="text-2xl">🏆</span>
            </div>

            <div className="space-y-4 flex-1 justify-center flex flex-col">
              {(
                [
                  { id: "bed", label: "Organización diaria" },
                  { id: "homework", label: "Concentración al estudiar" },
                  { id: "teeth", label: "Cuidado e higiene" },
                ] as const
              ).map((row) => (
                <div key={row.id} className="p-3 bg-white border border-orange-100 rounded-xl">
                  <div className="flex justify-between mb-2">
                    <span className="text-xs font-bold text-brand-slate">{row.label}</span>
                    <span className="text-xs font-black text-primary">{stars[row.id]} / 5 🌟</span>
                  </div>
                  <div className="flex gap-2 justify-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setRewardStar(row.id, star)}
                        className="p-1 cursor-pointer focus:outline-none transition-transform hover:scale-125"
                      >
                        <svg
                          className={`w-6 h-6 ${
                            star <= (stars[row.id] || 0)
                              ? "fill-accent-yellow text-accent-yellow"
                              : "text-gray-300 fill-none"
                          }`}
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.24.588 1.81l-3.97 2.883a1 1 0 00-.364 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.971-2.883a1 1 0 00-1.178 0l-3.97 2.883c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118L2.98 9.72c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                          />
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "emocional" && (
          <div className="flex-1 flex flex-col relative z-10">
            <div className="flex justify-between items-center mb-4 border-b border-orange-100 pb-2">
              <div>
                <h4 className="text-lg font-black text-brand-slate">❤️ Registro Emocional</h4>
                <p className="text-xs text-gray-500">¿Cómo te sientes ahora?</p>
              </div>
              <span className="text-2xl">😊</span>
            </div>

            <div className="flex-1 flex flex-col justify-center items-center">
              <div className="grid grid-cols-5 gap-3 w-full max-w-sm mb-6">
                {(
                  [
                    { id: "feliz", icon: "😀", label: "Feliz" },
                    { id: "animado", icon: "🚀", label: "Animado" },
                    { id: "cansado", icon: "😴", label: "Cansado" },
                    { id: "ansioso", icon: "😰", label: "Ansioso" },
                    { id: "triste", icon: "😢", label: "Triste" },
                  ] as const
                ).map((emoji) => (
                  <button
                    key={emoji.id}
                    onClick={() => setFeeling(emoji.id)}
                    className={`flex flex-col items-center p-2 rounded-xl border-2 transition-all cursor-pointer ${
                      feeling === emoji.id
                        ? "bg-primary/10 border-primary scale-110 shadow-sm"
                        : "bg-white border-orange-50 hover:border-orange-100"
                    }`}
                  >
                    <span className="text-2xl md:text-3xl mb-1">{emoji.icon}</span>
                    <span className="text-[10px] font-bold text-brand-slate">{emoji.label}</span>
                  </button>
                ))}
              </div>

              {feeling && (
                <div className="p-3 bg-orange-50 border border-orange-100 rounded-2xl w-full max-w-sm text-center">
                  <p className="text-xs md:text-sm text-brand-slate">
                    ¡Qué bueno que lo marcaste! <b>Sentir emociones es normal.</b> ¿Quieres que dibujemos o hablemos de eso?
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bottom indicator style (spiral binder effect / printable look) */}
        <div className="mt-4 pt-3 border-t border-dashed border-gray-200 flex justify-between items-center text-[10px] text-gray-400 font-bold">
          <span>💡 TDAH PRODUCTIVO KIDS</span>
          <span>PÁGINA IMPRIMIBLE</span>
        </div>
      </div>
    </div>
  );
}
