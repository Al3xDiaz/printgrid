import Link from "next/link";

const TOOLS = [
  {
    title: "Grid de Imágenes",
    description: "Imprimí varias imágenes por hoja. Elegís cuántas, el tamaño del papel y el ajuste.",
    href: "/grid",
    available: true,
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6}
          d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
    color: "blue",
  },
  {
    title: "Fotos Carnet",
    description: "6 fotos de 3.5×4.5 cm en papel 4×6. Medidas estándar Honduras. Incluye líneas de corte.",
    href: "/fotos-carnet",
    available: true,
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6}
          d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: "green",
  },
  {
    title: "CV",
    description: "Plantillas de currículum vitae listas para imprimir directamente desde el navegador.",
    href: "/cv",
    available: false,
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    color: "purple",
  },
  {
    title: "Documentos",
    description: "Cartas de renuncia, presentación, recomendación y más. Completá y listo para imprimir.",
    href: "/documentos",
    available: false,
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6}
          d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
      </svg>
    ),
    color: "orange",
  },
];

const COLOR_MAP: Record<string, { bg: string; icon: string; badge: string }> = {
  blue:   { bg: "bg-blue-50",   icon: "text-blue-500",   badge: "bg-blue-500" },
  green:  { bg: "bg-green-50",  icon: "text-green-500",  badge: "bg-green-500" },
  purple: { bg: "bg-purple-50", icon: "text-purple-400",  badge: "bg-purple-400" },
  orange: { bg: "bg-orange-50", icon: "text-orange-400", badge: "bg-orange-400" },
};

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-10">
      <div className="text-center space-y-3">
        <h1 className="text-3xl font-bold text-gray-900">
          Herramientas de impresión
        </h1>
        <p className="text-gray-500 max-w-md mx-auto">
          Todo se procesa en tu navegador. Ninguna imagen ni dato se sube a ningún servidor.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {TOOLS.map((tool) => {
          const colors = COLOR_MAP[tool.color];
          return (
            <Link
              key={tool.href}
              href={tool.href}
              className={[
                "group relative flex flex-col gap-4 p-6 bg-white border border-gray-200 rounded-2xl shadow-sm transition-all",
                tool.available
                  ? "hover:border-gray-300 hover:shadow-md cursor-pointer"
                  : "cursor-default opacity-70",
              ].join(" ")}
            >
              {!tool.available && (
                <span className="absolute top-4 right-4 text-xs font-semibold bg-gray-100 text-gray-400 px-2 py-0.5 rounded-full">
                  Próximamente
                </span>
              )}

              <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${colors.bg}`}>
                <span className={colors.icon}>{tool.icon}</span>
              </div>

              <div className="space-y-1 flex-1">
                <h2 className="font-semibold text-gray-900 text-lg">{tool.title}</h2>
                <p className="text-sm text-gray-500 leading-relaxed">{tool.description}</p>
              </div>

              {tool.available && (
                <div className="flex items-center gap-1 text-sm font-medium text-blue-500 group-hover:gap-2 transition-all">
                  Abrir
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
