import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Invitacion } from "@/components/Invitacion";
import { buscarEvento, todosLosEventos } from "@/lib/eventos";
import { nombresUnidos, partesFecha, zona } from "@/lib/formato";
import { ruta } from "@/lib/ruta";

export const dynamicParams = false;

export function generateStaticParams() {
  return todosLosEventos().map((e) => ({ slug: e.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const evento = buscarEvento(slug);
  if (!evento) return {};
  const titulo = `${evento.titulo} · ${nombresUnidos(evento.nombres)}`;
  const descripcion = `Te invitamos a celebrar el ${partesFecha(evento.fecha, zona(evento)).larga}.`;
  const imagen = evento.portada?.foto ? ruta(evento.portada.foto) : undefined;
  return {
    title: titulo,
    description: descripcion,
    // Las invitaciones de clientes no aparecen en Google.
    robots: evento.ejemplo ? undefined : { index: false, follow: false },
    openGraph: { title: titulo, description: descripcion, type: "website", images: imagen ? [imagen] : undefined },
  };
}

export default async function Pagina({ params }: Props) {
  const { slug } = await params;
  const evento = buscarEvento(slug);
  if (!evento) notFound();
  return <Invitacion evento={evento} />;
}
