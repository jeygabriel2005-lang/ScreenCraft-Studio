import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { Activo, Cliente, Pago } from "../../types/erp";
import { activosIniciales } from "../../data/erp/activos";
import { clientesIniciales } from "../../data/erp/clientes";
import { pagosIniciales } from "../../data/erp/pagos";

interface Toast {
  id: number;
  mensaje: string;
  tipo: "exito" | "error";
}

interface ErpCtx {
  activos: Activo[];
  clientes: Cliente[];
  pagos: Pago[];
  agregarActivo: (a: Activo) => void;
  actualizarActivo: (id: string, cambios: Partial<Activo>) => void;
  eliminarActivo: (id: string) => void;
  marcarPagado: (id: string) => void;
  restablecer: () => void;
  toast: Toast | null;
  notificar: (mensaje: string, tipo?: Toast["tipo"]) => void;
}

const Contexto = createContext<ErpCtx | null>(null);

export const useErp = (): ErpCtx => {
  const ctx = useContext(Contexto);
  if (!ctx) throw new Error("useErp debe usarse dentro de <ErpProvider>");
  return ctx;
};

const CLAVE = "tuxpan-erp-v1";

function cargar<T>(subclave: string, inicial: T): T {
  try {
    const raw = localStorage.getItem(`${CLAVE}:${subclave}`);
    return raw ? (JSON.parse(raw) as T) : inicial;
  } catch {
    return inicial;
  }
}

export function ErpProvider({ children }: { children: ReactNode }) {
  const [activos, setActivos] = useState<Activo[]>(() => cargar("activos", activosIniciales));
  const [pagos, setPagos] = useState<Pago[]>(() => cargar("pagos", pagosIniciales));
  const [clientes] = useState<Cliente[]>(clientesIniciales);
  const [toast, setToast] = useState<Toast | null>(null);

  // Persistencia simple (no hay base de datos, solo el navegador)
  useEffect(() => {
    try {
      localStorage.setItem(`${CLAVE}:activos`, JSON.stringify(activos));
    } catch {
      /* ignorar */
    }
  }, [activos]);
  useEffect(() => {
    try {
      localStorage.setItem(`${CLAVE}:pagos`, JSON.stringify(pagos));
    } catch {
      /* ignorar */
    }
  }, [pagos]);

  const notificar = useCallback((mensaje: string, tipo: Toast["tipo"] = "exito") => {
    const id = Date.now();
    setToast({ id, mensaje, tipo });
    window.setTimeout(() => setToast((t) => (t && t.id === id ? null : t)), 3500);
  }, []);

  const agregarActivo = (a: Activo) => {
    setActivos((p) => [a, ...p]);
    notificar(`Activo "${a.nombre}" agregado correctamente`);
  };

  const actualizarActivo = (id: string, cambios: Partial<Activo>) => {
    setActivos((p) => p.map((x) => (x.id === id ? { ...x, ...cambios } : x)));
    notificar("Cambios guardados");
  };

  const eliminarActivo = (id: string) => {
    setActivos((p) => p.filter((x) => x.id !== id));
    notificar("Activo eliminado");
  };

  const marcarPagado = (id: string) => {
    setPagos((p) => p.map((x) => (x.id === id ? { ...x, estatus: "Pagado" } : x)));
    notificar("Pago registrado como pagado");
  };

  const restablecer = () => {
    setActivos(activosIniciales);
    setPagos(pagosIniciales);
    notificar("Datos de ejemplo restablecidos");
  };

  return (
    <Contexto.Provider
      value={{
        activos,
        clientes,
        pagos,
        agregarActivo,
        actualizarActivo,
        eliminarActivo,
        marcarPagado,
        restablecer,
        toast,
        notificar,
      }}
    >
      {children}
    </Contexto.Provider>
  );
}
