import Link from "next/link";

const DOCUMENT_TYPES = [
  {
    title: "Carta de renuncia",
    desc: "Plantilla formal para presentar tu renuncia de manera profesional.",
    icon: "📄",
    href: "/documentos/renuncia",
  },
  {
    title: "Carta de presentación",
    desc: "Para acompañar tu CV en una solicitud de empleo.",
    icon: "✉️",
    href: "/documentos/presentacion",
  },
  {
    title: "Carta de recomendación",
    desc: "Plantilla para avalar las capacidades de otra persona.",
    icon: "⭐",
    href: "/documentos/recomendacion",
  },
];

export default function DocumentosPage() {
  return (
    <div className="no-print max-w-2xl mx-auto px-4 py-16 space-y-8">
      <div className="text-center space-y-3">
        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto">
          <svg className="w-8 h-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
              d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Documentos</h1>
        <p className="text-gray-400 text-sm max-w-sm mx-auto">
          Plantillas de cartas y documentos formales listos para completar e imprimir.
        </p>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
          Plantillas disponibles
        </p>
        <div className="grid gap-3">
          {DOCUMENT_TYPES.map(({ title, desc, icon, href }) => (
            <Link
              key={title}
              href={href}
              className="flex items-start gap-4 bg-white border border-gray-200 rounded-xl p-4 hover:border-blue-300 hover:shadow-sm transition-all group"
            >
              <span className="text-2xl">{icon}</span>
              <div className="flex-1">
                <p className="font-medium text-gray-800 group-hover:text-blue-600 transition-colors">{title}</p>
                <p className="text-sm text-gray-400">{desc}</p>
              </div>
              <svg className="w-4 h-4 text-gray-300 group-hover:text-blue-400 transition-colors self-center shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ))}
        </div>
      </div>

      <div className="text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-700 text-sm font-medium transition-colors"
        >
          ← Volver al inicio
        </Link>
      </div>
    </div>
  );
}
