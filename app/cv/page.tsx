import Link from "next/link";

export default function CVPage() {
  return (
    <div className="no-print max-w-2xl mx-auto px-4 py-16 text-center space-y-6">
      <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto">
        <svg className="w-8 h-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">CV</h1>
        <p className="text-gray-500 text-lg font-medium">Próximamente</p>
      </div>

      <p className="text-gray-400 max-w-sm mx-auto">
        Plantillas de currículum vitae listas para imprimir. Completá tu información y generá un CV profesional directamente desde el navegador.
      </p>

      <div className="flex flex-wrap justify-center gap-2 text-sm text-gray-400">
        {["Plantilla clásica", "Plantilla moderna", "Una página", "Export a PDF"].map((feat) => (
          <span key={feat} className="bg-gray-100 px-3 py-1 rounded-full">{feat}</span>
        ))}
      </div>

      <Link
        href="/"
        className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-700 text-sm font-medium transition-colors"
      >
        ← Volver al inicio
      </Link>
    </div>
  );
}
