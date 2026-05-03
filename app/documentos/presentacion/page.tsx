"use client";

import { useState } from "react";
import Link from "next/link";

const MESES = [
  "enero","febrero","marzo","abril","mayo","junio",
  "julio","agosto","septiembre","octubre","noviembre","diciembre",
];

function fechaLarga(iso: string) {
  if (!iso) return "_____ de __________ de _____";
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} de ${MESES[m - 1]} de ${y}`;
}

export default function PresentacionPage() {
  const [form, setForm] = useState({
    ciudad: "",
    fecha: "",
    empresa: "",
    puesto: "",
    miNombre: "",
    experiencia: "",
    habilidades: "",
    motivacion: "",
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const v = (val: string, fallback: string) => val.trim() || fallback;

  return (
    <>
      {/* Pantalla */}
      <div className="no-print bg-gray-50 pb-16">
        <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
          <div className="flex items-center gap-3">
            <Link href="/documentos" className="text-gray-400 hover:text-gray-600 transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Carta de presentación</h1>
              <p className="text-sm text-gray-500 mt-0.5">Completá los datos y descargá tu carta lista para imprimir</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 items-start">
            {/* Formulario */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 space-y-4">
              <h2 className="font-semibold text-gray-800 text-sm uppercase tracking-wide">Datos</h2>

              <Field label="Tu nombre completo">
                <input type="text" placeholder="Ej. Ana García" value={form.miNombre} onChange={set("miNombre")} />
              </Field>
              <Field label="Empresa a la que aplicás">
                <input type="text" placeholder="Ej. Tech Solutions S.A." value={form.empresa} onChange={set("empresa")} />
              </Field>
              <Field label="Puesto al que aplicás">
                <input type="text" placeholder="Ej. Desarrollador Frontend" value={form.puesto} onChange={set("puesto")} />
              </Field>
              <Field label="Ciudad">
                <input type="text" placeholder="Ej. Córdoba" value={form.ciudad} onChange={set("ciudad")} />
              </Field>
              <Field label="Fecha">
                <input type="date" value={form.fecha} onChange={set("fecha")} />
              </Field>
              <Field label="Tu experiencia relevante">
                <textarea
                  rows={3}
                  placeholder="Ej. 3 años de experiencia en desarrollo web con React y Node.js…"
                  value={form.experiencia}
                  onChange={set("experiencia")}
                />
              </Field>
              <Field label="Tus habilidades clave">
                <textarea
                  rows={3}
                  placeholder="Ej. trabajo en equipo, comunicación efectiva, resolución de problemas…"
                  value={form.habilidades}
                  onChange={set("habilidades")}
                />
              </Field>
              <Field label="Por qué querés el puesto">
                <textarea
                  rows={3}
                  placeholder="Ej. me motiva el rubro tecnológico y el impacto de los productos de esta empresa…"
                  value={form.motivacion}
                  onChange={set("motivacion")}
                />
              </Field>

              <button
                onClick={() => window.print()}
                className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors shadow-sm mt-2"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Imprimir / Guardar PDF
              </button>
            </div>

            {/* Vista previa */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-700">Vista previa</p>
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-8 text-sm leading-relaxed text-gray-800 font-serif space-y-4 min-h-[600px]">
                <DocumentoPresentacion form={form} v={v} fechaLarga={fechaLarga} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Impresión */}
      <div className="print-only hidden p-12 font-serif text-sm leading-relaxed text-gray-900 space-y-4">
        <DocumentoPresentacion form={form} v={v} fechaLarga={fechaLarga} />
      </div>
    </>
  );
}

function DocumentoPresentacion({
  form,
  v,
  fechaLarga,
}: {
  form: Record<string, string>;
  v: (val: string, fallback: string) => string;
  fechaLarga: (iso: string) => string;
}) {
  return (
    <>
      <p className="text-right text-gray-500">
        {v(form.ciudad, "_____________")}, {fechaLarga(form.fecha)}
      </p>

      <div className="space-y-0.5">
        <p className="font-semibold">Departamento de Recursos Humanos</p>
        <p className="text-gray-600">{v(form.empresa, "Empresa")}</p>
      </div>

      <p>Estimados/as señores/as:</p>

      <p>
        Me dirijo a ustedes con el fin de postularme para el puesto de{" "}
        <strong>{v(form.puesto, "_______________")}</strong> en{" "}
        <strong>{v(form.empresa, "_______________")}</strong>.
        Mi nombre es <strong>{v(form.miNombre, "_______________")}</strong> y considero
        que mi perfil se ajusta a los requisitos del puesto.
      </p>

      {form.experiencia.trim() ? (
        <p>
          En cuanto a mi experiencia, {form.experiencia.trim()}.
        </p>
      ) : (
        <p className="text-gray-400 italic">
          [Tu experiencia relevante aparecerá aquí]
        </p>
      )}

      {form.habilidades.trim() ? (
        <p>
          Entre mis principales habilidades se destacan {form.habilidades.trim()}.
        </p>
      ) : (
        <p className="text-gray-400 italic">
          [Tus habilidades clave aparecerán aquí]
        </p>
      )}

      {form.motivacion.trim() ? (
        <p>
          Me motiva esta oportunidad porque {form.motivacion.trim()}.
        </p>
      ) : (
        <p className="text-gray-400 italic">
          [Tu motivación aparecerá aquí]
        </p>
      )}

      <p>
        Quedo a su disposición para ampliar la información en una entrevista personal.
        Adjunto mi currículum vitae para su consideración.
      </p>

      <p>Atentamente,</p>

      <div className="pt-16 space-y-0.5">
        <p className="border-t border-gray-400 w-48">
          &nbsp;
        </p>
        <p className="font-semibold">{v(form.miNombre, "Nombre y apellido")}</p>
      </div>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <label className="block text-xs font-medium text-gray-600">{label}</label>
      <div className="[&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-gray-200 [&_input]:px-3 [&_input]:py-2 [&_input]:text-sm [&_input]:outline-none [&_input]:focus:border-blue-400 [&_input]:focus:ring-2 [&_input]:focus:ring-blue-100 [&_textarea]:w-full [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-gray-200 [&_textarea]:px-3 [&_textarea]:py-2 [&_textarea]:text-sm [&_textarea]:outline-none [&_textarea]:focus:border-blue-400 [&_textarea]:focus:ring-2 [&_textarea]:focus:ring-blue-100 [&_textarea]:resize-none">
        {children}
      </div>
    </div>
  );
}
