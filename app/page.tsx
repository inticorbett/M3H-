"use client";

import { useState, useEffect, useRef } from "react";

// ============ TIPOS ============
type Estado = "pendiente" | "curso" | "pausa" | "fin" | "firmada";

type Cliente = {
  id: string;
  nombre: string;
  cuit: string;
  direccion: string;
  contacto: string;
};

type Material = {
  id: string;
  nombre: string;
  cantidad: number;
  unidad: string;
};

// ============ DATA DEMO ============
const CLIENTES_DEMO: Cliente[] = [
  { id: "c1", nombre: "Frigorífico del Sur S.A.", cuit: "30-12345678-9", direccion: "Av. San Martín 2340, Río Gallegos", contacto: "Juan Pérez" },
  { id: "c2", nombre: "Hotel Aonikenk", cuit: "30-87654321-0", direccion: "Av. Kirchner 1450, Río Gallegos", contacto: "María López" },
  { id: "c3", nombre: "Estancia La Anita", cuit: "30-11223344-5", direccion: "Ruta 40 km 2380, Santa Cruz", contacto: "Roberto Fernández" },
  { id: "c4", nombre: "Municipio Río Gallegos", cuit: "30-99887766-3", direccion: "Av. San Martín 1200", contacto: "Laura González" },
  { id: "c5", nombre: "Hotel Costaustralis", cuit: "30-55443322-1", direccion: "Av. Roca 600, El Calafate", contacto: "Carlos Romero" },
];

const UNIDADES = ["u", "m", "kg", "lts", "rollo"];

// ============ HELPERS ============
function formatearTiempo(s: number): string {
  const h = String(Math.floor(s / 3600)).padStart(2, "0");
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${h}:${m}:${ss}`;
}

function formatearTiempoLargo(s: number): string {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  if (h > 0) return `${h}h ${m}m ${ss}s`;
  if (m > 0) return `${m}m ${ss}s`;
  return `${ss}s`;
}

function formatearFecha(d: Date): string {
  return d.toLocaleString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ============ COMPONENTE PRINCIPAL ============
export default function OrdenTrabajoPage() {
  const [estado, setEstado] = useState<Estado>("pendiente");
  const [clienteId, setClienteId] = useState<string>("");
  const [descripcion, setDescripcion] = useState<string>("");
  const [inicioFecha, setInicioFecha] = useState<Date | null>(null);
  const [finFecha, setFinFecha] = useState<Date | null>(null);
  const [segundos, setSegundos] = useState(0);
  const [materiales, setMateriales] = useState<Material[]>([]);
  const [firmanteName, setFirmanteName] = useState("");
  const [firmanteDni, setFirmanteDni] = useState("");
  const [firmaDataUrl, setFirmaDataUrl] = useState<string | null>(null);

  const cliente = CLIENTES_DEMO.find((c) => c.id === clienteId);
  const numeroOT = useRef(`#${String(Math.floor(Math.random() * 9000) + 1000)}`).current;

  // Cronómetro
  useEffect(() => {
    if (estado !== "curso") return;
    const intervalo = setInterval(() => setSegundos((s) => s + 1), 1000);
    return () => clearInterval(intervalo);
  }, [estado]);

  // ============ ACCIONES ============
  const iniciar = () => {
    if (!clienteId) {
      alert("Seleccioná un cliente primero");
      return;
    }
    if (!descripcion.trim()) {
      alert("Agregá una descripción del trabajo");
      return;
    }
    setInicioFecha(new Date());
    setEstado("curso");
  };

  const pausar = () => setEstado("pausa");
  const reanudar = () => setEstado("curso");

  const finalizar = () => {
    setFinFecha(new Date());
    setEstado("fin");
  };

  const confirmarFirma = () => {
    if (!firmanteName.trim() || !firmanteDni.trim()) {
      alert("Completá nombre y DNI del cliente");
      return;
    }
    if (!firmaDataUrl) {
      alert("El cliente debe firmar antes de cerrar");
      return;
    }
    setEstado("firmada");
  };

  const reiniciar = () => {
    setEstado("pendiente");
    setClienteId("");
    setDescripcion("");
    setInicioFecha(null);
    setFinFecha(null);
    setSegundos(0);
    setMateriales([]);
    setFirmanteName("");
    setFirmanteDni("");
    setFirmaDataUrl(null);
  };

  // ============ MATERIALES ============
  const agregarMaterial = (nombre: string, cantidad: number, unidad: string) => {
    setMateriales((prev) => [
      ...prev,
      { id: `m${Date.now()}`, nombre, cantidad, unidad },
    ]);
  };

  const eliminarMaterial = (id: string) => {
    setMateriales((prev) => prev.filter((m) => m.id !== id));
  };

  // ============ RENDER ============
  return (
    <div className="min-h-screen bg-gray-50">
      {/* HEADER */}
      <header className="bg-white border-b border-gray-200 px-4 py-4 sm:px-6">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-m3h-red text-white px-3 py-1.5 rounded font-bold tracking-widest text-sm">M3H</div>
            <div className="text-xs text-gray-500 tracking-wider hidden sm:block">CLIMATIZACIÓN</div>
          </div>
          <div className="text-xs text-gray-500">
            <span className="font-medium text-gray-700">Orden de Trabajo</span> · {numeroOT}
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 sm:px-6 sm:py-8">

        {/* TÍTULO */}
        <div className="mb-6">
          <div className="text-xs text-m3h-red tracking-widest font-medium uppercase mb-2">M3H Field · Demo</div>
          <h1 className="font-display text-3xl sm:text-4xl font-medium leading-tight">
            Nueva orden de trabajo
          </h1>
          <p className="text-gray-600 text-sm mt-2">
            Seleccioná el cliente, registrá tiempos, agregá materiales y obtené la conformidad firmada.
          </p>
        </div>

        {/* BARRA DE PROGRESO */}
        <ProgressBar estado={estado} />

        {/* PASO 1: CLIENTE Y DESCRIPCIÓN */}
        <Section
          numero="01"
          titulo="Cliente y trabajo"
          activo={estado === "pendiente"}
          completado={estado !== "pendiente"}
        >
          <div className="space-y-3">
            <div>
              <label className="block text-xs text-gray-500 uppercase tracking-wider font-medium mb-2">Cliente</label>
              <select
                value={clienteId}
                onChange={(e) => setClienteId(e.target.value)}
                disabled={estado !== "pendiente"}
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white disabled:bg-gray-50 disabled:text-gray-500 focus:outline-none focus:ring-2 focus:ring-m3h-red focus:border-m3h-red"
              >
                <option value="">— Seleccionar cliente —</option>
                {CLIENTES_DEMO.map((c) => (
                  <option key={c.id} value={c.id}>{c.nombre}</option>
                ))}
              </select>
              {cliente && (
                <div className="mt-2 text-xs text-gray-500 space-y-0.5">
                  <div>CUIT {cliente.cuit}</div>
                  <div>{cliente.direccion}</div>
                  <div>Contacto: {cliente.contacto}</div>
                </div>
              )}
            </div>
            <div>
              <label className="block text-xs text-gray-500 uppercase tracking-wider font-medium mb-2">Descripción del trabajo</label>
              <input
                type="text"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                disabled={estado !== "pendiente"}
                placeholder="Ej: Instalación split 3000F + ductos sala principal"
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white disabled:bg-gray-50 disabled:text-gray-500 focus:outline-none focus:ring-2 focus:ring-m3h-red focus:border-m3h-red"
              />
            </div>
          </div>
        </Section>

        {/* PASO 2: CRONÓMETRO */}
        <Section
          numero="02"
          titulo="Tiempo de servicio"
          activo={estado === "curso" || estado === "pausa"}
          completado={estado === "fin" || estado === "firmada"}
        >
          {estado === "pendiente" ? (
            <div className="text-center py-6">
              <button
                onClick={iniciar}
                className="bg-m3h-red text-white px-6 py-3 rounded-lg font-medium text-sm hover:bg-m3h-red-dark transition-colors w-full sm:w-auto"
              >
                Iniciar trabajo
              </button>
              <p className="text-xs text-gray-500 mt-3">
                Al iniciar, se registra la hora exacta de comienzo
              </p>
            </div>
          ) : (
            <div>
              <div className={`rounded-lg p-5 transition-colors ${
                estado === "curso" ? "bg-m3h-red-50 border border-m3h-red-100" :
                estado === "pausa" ? "bg-amber-50 border border-amber-200" :
                "bg-green-50 border border-green-200"
              }`}>
                <div className="flex items-center justify-between mb-3">
                  <div className={`text-xs font-medium tracking-wider ${
                    estado === "curso" ? "text-m3h-red" :
                    estado === "pausa" ? "text-amber-700" :
                    "text-green-700"
                  }`}>
                    {estado === "curso" && "● EN CURSO"}
                    {estado === "pausa" && "■ PAUSADA"}
                    {(estado === "fin" || estado === "firmada") && "✓ FINALIZADA"}
                  </div>
                  {inicioFecha && (
                    <div className="text-xs text-gray-500">
                      Inicio: {formatearFecha(inicioFecha)}
                    </div>
                  )}
                </div>
                <div className="font-display text-4xl sm:text-5xl font-medium tabular-nums tracking-tight">
                  {formatearTiempo(segundos)}
                </div>
                {finFecha && (
                  <div className="text-xs text-gray-500 mt-3">
                    Finalizado: {formatearFecha(finFecha)}
                  </div>
                )}
              </div>

              {(estado === "curso" || estado === "pausa") && (
                <div className="grid grid-cols-2 gap-2 mt-3">
                  {estado === "curso" && (
                    <>
                      <button
                        onClick={pausar}
                        className="bg-amber-50 border border-amber-300 text-amber-800 py-3 rounded-lg font-medium text-sm hover:bg-amber-100 transition-colors"
                      >
                        Pausar
                      </button>
                      <button
                        onClick={finalizar}
                        className="bg-green-50 border border-green-400 text-green-800 py-3 rounded-lg font-medium text-sm hover:bg-green-100 transition-colors"
                      >
                        Finalizar
                      </button>
                    </>
                  )}
                  {estado === "pausa" && (
                    <>
                      <button
                        onClick={reanudar}
                        className="bg-m3h-red text-white py-3 rounded-lg font-medium text-sm hover:bg-m3h-red-dark transition-colors"
                      >
                        Reanudar
                      </button>
                      <button
                        onClick={finalizar}
                        className="bg-green-50 border border-green-400 text-green-800 py-3 rounded-lg font-medium text-sm hover:bg-green-100 transition-colors"
                      >
                        Finalizar
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          )}
        </Section>

        {/* PASO 3: MATERIALES */}
        <Section
          numero="03"
          titulo="Materiales utilizados"
          activo={estado === "curso" || estado === "pausa" || estado === "fin"}
          completado={estado === "firmada"}
        >
          {estado === "pendiente" ? (
            <p className="text-sm text-gray-400 italic">Disponible al iniciar el trabajo</p>
          ) : (
            <>
              {estado !== "firmada" && (
                <FormularioMaterial onAgregar={agregarMaterial} />
              )}

              {materiales.length > 0 ? (
                <div className="border border-gray-200 rounded-lg overflow-hidden mt-3">
                  {materiales.map((m, i) => (
                    <div
                      key={m.id}
                      className={`flex items-center justify-between px-3 py-2.5 text-sm ${
                        i !== materiales.length - 1 ? "border-b border-gray-200" : ""
                      }`}
                    >
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{m.nombre}</div>
                        <div className="text-xs text-gray-500 mt-0.5">
                          {m.cantidad} {m.unidad}
                        </div>
                      </div>
                      {estado !== "firmada" && (
                        <button
                          onClick={() => eliminarMaterial(m.id)}
                          className="text-gray-400 hover:text-m3h-red transition-colors text-lg leading-none px-2"
                          aria-label="Eliminar"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-400 italic mt-3">No hay materiales cargados todavía</p>
              )}
            </>
          )}
        </Section>

        {/* PASO 4: CONFORMIDAD Y FIRMA */}
        <Section
          numero="04"
          titulo="Conformidad del cliente"
          activo={estado === "fin"}
          completado={estado === "firmada"}
        >
          {estado === "pendiente" || estado === "curso" || estado === "pausa" ? (
            <p className="text-sm text-gray-400 italic">Disponible al finalizar el trabajo</p>
          ) : estado === "fin" ? (
            <div className="space-y-4">
              {/* Resumen */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <div className="text-xs text-gray-500 uppercase tracking-wider font-medium mb-2">Resumen</div>
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cliente</span>
                    <span className="font-medium">{cliente?.nombre}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tiempo total</span>
                    <span className="font-medium">{formatearTiempoLargo(segundos)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Materiales</span>
                    <span className="font-medium">{materiales.length} ítems</span>
                  </div>
                </div>
              </div>

              {/* Datos del firmante */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-500 uppercase tracking-wider font-medium mb-2">Nombre completo</label>
                  <input
                    type="text"
                    value={firmanteName}
                    onChange={(e) => setFirmanteName(e.target.value)}
                    placeholder="Juan Pérez"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-m3h-red focus:border-m3h-red"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 uppercase tracking-wider font-medium mb-2">DNI</label>
                  <input
                    type="text"
                    value={firmanteDni}
                    onChange={(e) => setFirmanteDni(e.target.value)}
                    placeholder="28.453.221"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-m3h-red focus:border-m3h-red"
                  />
                </div>
              </div>

              {/* Canvas firma */}
              <div>
                <label className="block text-xs text-gray-500 uppercase tracking-wider font-medium mb-2">Firma</label>
                <CanvasFirma onChange={setFirmaDataUrl} />
                <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                  Al firmar, el cliente confirma que el trabajo descrito en la OT {numeroOT} fue realizado conforme a lo acordado.
                </p>
              </div>

              <button
                onClick={confirmarFirma}
                className="w-full bg-m3h-red text-white py-3.5 rounded-lg font-medium text-sm hover:bg-m3h-red-dark transition-colors"
              >
                Cerrar OT con conformidad firmada
              </button>
            </div>
          ) : (
            // FIRMADA
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-5 text-center">
                <div className="text-green-700 font-medium mb-1">✓ OT cerrada y firmada</div>
                <div className="text-xs text-gray-600">
                  Conformidad registrada el {formatearFecha(new Date())}
                </div>
              </div>

              <ResumenFinal
                numeroOT={numeroOT}
                cliente={cliente!}
                descripcion={descripcion}
                inicioFecha={inicioFecha!}
                finFecha={finFecha!}
                segundos={segundos}
                materiales={materiales}
                firmanteName={firmanteName}
                firmanteDni={firmanteDni}
                firmaDataUrl={firmaDataUrl!}
              />

              <button
                onClick={reiniciar}
                className="w-full bg-white border border-gray-300 text-gray-700 py-3 rounded-lg font-medium text-sm hover:bg-gray-50 transition-colors"
              >
                Crear nueva OT
              </button>
            </div>
          )}
        </Section>

        {/* FOOTER */}
        <div className="text-center mt-12 pb-6">
          <div className="text-xs text-gray-400">
            M3H Field · Demo v1.0 · Desarrollado con <span className="text-m3h-red">pymesars</span>
          </div>
        </div>
      </main>
    </div>
  );
}

// ============ COMPONENTES AUXILIARES ============

function ProgressBar({ estado }: { estado: Estado }) {
  const pasos = [
    { key: "pendiente", label: "Cliente" },
    { key: "curso", label: "Tiempo" },
    { key: "fin", label: "Materiales" },
    { key: "firmada", label: "Firma" },
  ];

  const indices: Record<Estado, number> = {
    pendiente: 0,
    curso: 1,
    pausa: 1,
    fin: 2,
    firmada: 3,
  };
  const actual = indices[estado];

  return (
    <div className="mb-6 hidden sm:block">
      <div className="flex items-center justify-between gap-2">
        {pasos.map((paso, i) => (
          <div key={paso.key} className="flex items-center gap-2 flex-1">
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 ${
                i < actual
                  ? "bg-green-500 text-white"
                  : i === actual
                  ? "bg-m3h-red text-white"
                  : "bg-gray-200 text-gray-400"
              }`}
            >
              {i < actual ? "✓" : i + 1}
            </div>
            <div
              className={`text-xs font-medium ${
                i <= actual ? "text-gray-700" : "text-gray-400"
              }`}
            >
              {paso.label}
            </div>
            {i !== pasos.length - 1 && (
              <div
                className={`flex-1 h-px ${i < actual ? "bg-green-500" : "bg-gray-200"}`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Section({
  numero,
  titulo,
  activo,
  completado,
  children,
}: {
  numero: string;
  titulo: string;
  activo: boolean;
  completado: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      className={`bg-white border rounded-xl p-5 mb-3 transition-all ${
        activo ? "border-m3h-red shadow-sm" : "border-gray-200"
      }`}
    >
      <div className="flex items-baseline gap-3 mb-4">
        <span
          className={`font-display text-2xl font-medium ${
            completado ? "text-green-600" : activo ? "text-m3h-red" : "text-gray-300"
          }`}
        >
          {numero}
        </span>
        <h2 className="font-display text-lg font-medium text-gray-900">{titulo}</h2>
        {completado && (
          <span className="ml-auto text-xs text-green-600 font-medium">✓</span>
        )}
      </div>
      {children}
    </section>
  );
}

function FormularioMaterial({
  onAgregar,
}: {
  onAgregar: (nombre: string, cantidad: number, unidad: string) => void;
}) {
  const [nombre, setNombre] = useState("");
  const [cantidad, setCantidad] = useState("1");
  const [unidad, setUnidad] = useState("u");

  const submit = () => {
    if (!nombre.trim()) return;
    const cantNum = parseFloat(cantidad);
    if (isNaN(cantNum) || cantNum <= 0) return;
    onAgregar(nombre.trim(), cantNum, unidad);
    setNombre("");
    setCantidad("1");
    setUnidad("u");
  };

  return (
    <div className="grid grid-cols-12 gap-2 items-end">
      <div className="col-span-12 sm:col-span-6">
        <label className="block text-xs text-gray-500 uppercase tracking-wider font-medium mb-2">Material</label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") submit(); }}
          placeholder="Ej: Caño cobre 1/4"
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-m3h-red focus:border-m3h-red"
        />
      </div>
      <div className="col-span-5 sm:col-span-2">
        <label className="block text-xs text-gray-500 uppercase tracking-wider font-medium mb-2">Cant.</label>
        <input
          type="number"
          step="0.1"
          min="0"
          value={cantidad}
          onChange={(e) => setCantidad(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") submit(); }}
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-m3h-red focus:border-m3h-red"
        />
      </div>
      <div className="col-span-3 sm:col-span-2">
        <label className="block text-xs text-gray-500 uppercase tracking-wider font-medium mb-2">Unid.</label>
        <select
          value={unidad}
          onChange={(e) => setUnidad(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-m3h-red focus:border-m3h-red"
        >
          {UNIDADES.map((u) => <option key={u} value={u}>{u}</option>)}
        </select>
      </div>
      <div className="col-span-4 sm:col-span-2">
        <button
          onClick={submit}
          className="w-full bg-gray-900 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors"
        >
          + Agregar
        </button>
      </div>
    </div>
  );
}

function CanvasFirma({ onChange }: { onChange: (dataUrl: string | null) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dibujando, setDibujando] = useState(false);
  const [tieneFirma, setTieneFirma] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = canvas.offsetWidth * ratio;
    canvas.height = canvas.offsetHeight * ratio;
    ctx.scale(ratio, ratio);
    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    if ("touches" in e) {
      return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const start = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    setDibujando(true);
  };

  const move = (e: React.MouseEvent | React.TouchEvent) => {
    if (!dibujando) return;
    e.preventDefault();
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const end = () => {
    if (!dibujando) return;
    setDibujando(false);
    const canvas = canvasRef.current;
    if (canvas) {
      setTieneFirma(true);
      onChange(canvas.toDataURL("image/png"));
    }
  };

  const limpiar = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setTieneFirma(false);
    onChange(null);
  };

  return (
    <div>
      <div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 relative">
        <canvas
          ref={canvasRef}
          className="signature-canvas w-full h-32 sm:h-40 block touch-none"
          onMouseDown={start}
          onMouseMove={move}
          onMouseUp={end}
          onMouseLeave={end}
          onTouchStart={start}
          onTouchMove={move}
          onTouchEnd={end}
        />
        {!tieneFirma && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-gray-400 text-sm">
            Firmá con el dedo o el mouse
          </div>
        )}
      </div>
      {tieneFirma && (
        <button
          onClick={limpiar}
          className="text-xs text-m3h-red font-medium mt-2 hover:underline"
        >
          Borrar firma
        </button>
      )}
    </div>
  );
}

function ResumenFinal({
  numeroOT, cliente, descripcion, inicioFecha, finFecha, segundos,
  materiales, firmanteName, firmanteDni, firmaDataUrl,
}: {
  numeroOT: string;
  cliente: Cliente;
  descripcion: string;
  inicioFecha: Date;
  finFecha: Date;
  segundos: number;
  materiales: Material[];
  firmanteName: string;
  firmanteDni: string;
  firmaDataUrl: string;
}) {
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-lg font-medium">{numeroOT}</span>
          <span className="text-xs text-gray-500">· Comprobante</span>
        </div>
        <div className="text-xs text-gray-600 mt-1">{descripcion}</div>
      </div>

      <div className="p-4 space-y-3 text-sm">
        <div>
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Cliente</div>
          <div className="font-medium">{cliente.nombre}</div>
          <div className="text-xs text-gray-500">CUIT {cliente.cuit}</div>
          <div className="text-xs text-gray-500">{cliente.direccion}</div>
        </div>
        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100">
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Inicio</div>
            <div className="text-xs">{formatearFecha(inicioFecha)}</div>
          </div>
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Finalizado</div>
            <div className="text-xs">{formatearFecha(finFecha)}</div>
          </div>
        </div>
        <div className="pt-3 border-t border-gray-100">
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Tiempo total</div>
          <div className="font-display text-2xl font-medium">{formatearTiempoLargo(segundos)}</div>
        </div>
        {materiales.length > 0 && (
          <div className="pt-3 border-t border-gray-100">
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Materiales ({materiales.length})</div>
            <div className="space-y-1">
              {materiales.map((m) => (
                <div key={m.id} className="flex justify-between text-xs">
                  <span>{m.nombre}</span>
                  <span className="text-gray-500">{m.cantidad} {m.unidad}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="pt-3 border-t border-gray-100">
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Conformidad firmada</div>
          <div className="text-sm font-medium">{firmanteName}</div>
          <div className="text-xs text-gray-500">DNI {firmanteDni}</div>
          <div className="mt-2 border border-gray-200 rounded-lg p-2 bg-gray-50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={firmaDataUrl} alt="Firma del cliente" className="max-h-20 mx-auto" />
          </div>
        </div>
      </div>
    </div>
  );
}
