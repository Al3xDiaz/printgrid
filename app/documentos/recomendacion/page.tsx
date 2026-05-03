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

export default function RecomendacionPage() {
  const [form, setForm] = useState({
    ciudad: "",
    fecha: "",
    miNombre: "",
    miCargo: "",
    miEmpresa: "",
    recomendadoNombre: "",
    recomendadoCargo: "",
    periodo: "",
    cualidades: "",
    logros: "",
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
              <h1 className="text-xl font-bold text-gray-900">Carta de recomendación</h1>
              <p className="text-sm text-gray-500 mt-0.5">Completá los datos y descargá la carta lista para imprimir</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 items-start">
            {/* Formulario */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 space-y-4">
              <h2 className="font-semibold text-gray-800 text-sm uppercase tracking-wide">Datos</h2>

              <p className="text-xs text-gray-400 -mt-1">Quien escribe la carta</p>
              <Field label="Tu nombre completo">
                <input type="text" placeholder="Ej. Carlos Martínez" value={form.miNombre} onChange={set("miNombre")} />
              </Field>
              <Field label="Tu cargo">
                <input type="text" placeholder="Ej. Director de Operaciones" value={form.miCargo} onChange={set("miCargo")} />
              </Field>
              <Field label="Tu empresa">
                <input type="text" placeholder="Ej. Empresa S.A." value={form.miEmpresa} onChange={set("miEmpresa")} />
              </Field>

              <p className="text-xs text-gray-400 pt-1 border-t border-gray-100">Persona recomendada</p>
              <Field label="Nombre del recomendado/a">
                <input type="text" placeholder="Ej. Laura Fernández" value={form.recomendadoNombre} onChange={set("recomendadoNombre")} />
              </Field>
              <Field label="Cargo / rol que desempeñó">
                <input type="text" placeholder="Ej. Diseñadora UX" value={form.recomendadoCargo} onChange={set("recomendadoCargo")} />
              </Field>
              <Field label="Período trabajado juntos">
                <input type="text" placeholder="Ej. enero 2022 – diciembre 2024" value={form.periodo} onChange={set("periodo")} />
              </Field>
              <Field label="Cualidades y habilidades">
                <textarea
                  rows={3}
                  placeholder="Ej. proactividad, liderazgo, excelente comunicación…"
                  value={form.cualidades}
                  onChange={set("cualidades")}
                />
              </Field>
              <Field label="Logros o contribuciones destacadas">
                <textarea
                  rows={3}
                  placeholder="Ej. lideró el rediseño del producto aumentando la retención un 30%…"
                  value={form.logros}
                  onChange={set("logros")}
                />
              </Field>

              <p className="text-xs text-gray-400 pt-1 border-t border-gray-100">Carta</p>
              <Field label="Ciudad">
                <input type="text" placeholder="Ej. Rosario" value={form.ciudad} onChange={set("ciudad")} />
              </Field>
              <Field label="Fecha">
                <input type="date" value={form.fecha} onChange={set("fecha")} />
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
                <DocumentoRecomendacion form={form} v={v} fechaLarga={fechaLarga} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Impresión */}
      <div className="print-only hidden p-12 font-serif text-sm leading-relaxed text-gray-900 space-y-4">
        <DocumentoRecomendacion form={form} v={v} fechaLarga={fechaLarga} />
      </div>
    </>
  );
}

function DocumentoRecomendacion({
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

      <p>A quien corresponda:</p>

      <p>
        Por medio de la presente, yo <strong>{v(form.miNombre, "_______________")}</strong>,{" "}
        {v(form.miCargo, "_______________")} de{" "}
        <strong>{v(form.miEmpresa, "_______________")}</strong>, me complace recomendar
        a <strong>{v(form.recomendadoNombre, "_______________")}</strong>, quien se
        desempeñó como <strong>{v(form.recomendadoCargo, "_______________")}</strong>{" "}
        {form.periodo.trim() ? `durante ${form.periodo.trim()}` : ""}.
      </p>

      {form.cualidades.trim() ? (
        <p>
          Durante el tiempo que trabajamos juntos pude observar sus destacadas cualidades:
          {" "}{form.cualidades.trim()}.
        </p>
      ) : (
        <p className="text-gray-400 italic">
          [Las cualidades y habilidades aparecerán aquí]
        </p>
      )}

      {form.logros.trim() ? (
        <p>
          Entre sus contribuciones más destacadas se encuentran: {form.logros.trim()}.
        </p>
      ) : (
        <p className="text-gray-400 italic">
          [Los logros destacados aparecerán aquí]
        </p>
      )}

      <p>
        Por todo lo expuesto, recomiendo ampliamente a{" "}
        <strong>{v(form.recomendadoNombre, "_______________")}</strong> para cualquier
        posición o proyecto en el que participe. No duden en comunicarse conmigo si
        desean mayor información.
      </p>

      <p>Atentamente,</p>

      <div className="pt-16 space-y-0.5">
        <p className="border-t border-gray-400 w-48">
          &nbsp;
        </p>
        <p className="font-semibold">{v(form.miNombre, "Nombre y apellido")}</p>
        <p className="text-gray-600">{v(form.miCargo, "Cargo")}</p>
        <p className="text-gray-600">{v(form.miEmpresa, "Empresa")}</p>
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
