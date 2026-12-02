export type TipoActivo = "Terreno" | "Residencia" | "Local" | "Marina";
export type EstatusActivo = "Disponible" | "Apartado" | "Vendido";

export interface Activo {
  id: string;
  nombre: string;
  tipo: TipoActivo;
  ubicacion: string;
  valor: number;
  estatus: EstatusActivo;
}

export type EtapaCliente = "Prospecto" | "Negociación" | "Cliente";

export interface Cliente {
  id: string;
  nombre: string;
  correo: string;
  telefono: string;
  interes: string;
  etapa: EtapaCliente;
}

export type EstatusPago = "Pagado" | "Pendiente" | "Vencido";

export interface Pago {
  id: string;
  folio: string;
  clienteId: string;
  activoId: string;
  concepto: string;
  monto: number;
  fecha: string; // formato AAAA-MM-DD
  estatus: EstatusPago;
}
