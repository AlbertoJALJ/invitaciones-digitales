import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Invitacion } from "@/components/Invitacion";
import { ESTILOS, buscarEstilo } from "@/lib/estilos";
import { eventoDeMuestra } from "@/lib/muestras";

export const dynamicParams = false;

export function generateStaticParams() {
  return ESTILOS.map((e) => ({ estilo: e.id }));
}

type Props = { params: Promise<{ estilo: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { estilo } = await params;
  const e = buscarEstilo(estilo);
  if (!e) return {};
  return { title: `Estilo ${String(e.numero).padStart(2, "0")} · ${e.diseno.nombre} ${e.tema.nombre}` };
}

export default async function Muestra({ params }: Props) {
  const { estilo } = await params;
  const e = buscarEstilo(estilo);
  if (!e) notFound();
  return <Invitacion evento={eventoDeMuestra(e.id, e.tema.muestra)} />;
}
