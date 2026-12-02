import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { Contacto, EtapaPipeline } from "../../types/crm";
import { contactosIniciales } from "../../data/crm/contactos";

interface Toast {
  id: number;
  mensaje: string;
  tipo: "exito" | "error";
}

interface CrmCtx {
  contactos: Contacto[];
  mover: (id: string, etapa: EtapaPipeline) => void;
  agregar: (c: Contacto) => void;
  restablecer: () => void;
  toast: Toast | null;
  notificar: (mensaje: string, tipo?: Toast["tipo"]) => void;
}

const Contexto = createContext<CrmCtx | null>(null);

export const useCrm = (): CrmCtx => {
  const ctx = useContext(Contexto);
  if (!ctx) throw new Error("useCrm debe usarse dentro de <CrmProvider>");
  return ctx;
};

const CLAVE = "tuxpan-crm-v2:contactos";

function cargar(): Contacto[] {
  try {
    const raw = localStorage.getItem(CLAVE);
    return raw ? (JSON.parse(raw) as Contacto[]) : contactosIniciales;
  } catch {
    return contactosIniciales;
  }
}

export function CrmProvider({ children }: { children: ReactNode }) {
  const [contactos, setContactos] = useState<Contacto[]>(cargar);
  const [toast, setToast] = useState<Toast | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(contactos));
    } catch {
      /* sin almacenamiento disponible: se ignora */
    }
  }, [contactos]);

  const notificar = useCallback((mensaje: string, tipo: Toast["tipo"] = "exito") => {
    const id = Date.now();
    setToast({ id, mensaje, tipo });
    window.setTimeout(() => setToast((t) => (t && t.id === id ? null : t)), 3500);
  }, []);

  const mover = (id: string, etapa: EtapaPipeline) => {
    const c = contactos.find((x) => x.id === id);
    setContactos((p) => p.map((x) => (x.id === id ? { ...x, etapa } : x)));
    if (c) notificar(`${c.nombre} pasó a "${etapa}"`);
  };

  const agregar = (c: Contacto) => {
    setContactos((p) => [c, ...p]);
    notificar(`Contacto "${c.nombre}" agregado`);
  };

  const restablecer = () => {
    setContactos(contactosIniciales);
    notificar("Datos de ejemplo restablecidos");
  };

  return (
    <Contexto.Provider value={{ contactos, mover, agregar, restablecer, toast, notificar }}>
      {children}
    </Contexto.Provider>
  );
}
