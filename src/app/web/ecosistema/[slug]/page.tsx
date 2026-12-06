import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import TicketDetailClient from './TicketDetailClient'
import {
  ECOSISTEMA_TICKETS,
  getTicketBySlug
} from '@/lib/software/ecosistemaData'

export function generateStaticParams() {
  return ECOSISTEMA_TICKETS.map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const ticket = getTicketBySlug(slug)
  if (!ticket) {
    return { title: 'Ticket no encontrado | ATOMIC Systems' }
  }
  return {
    title: `${ticket.title} | Ecosistema Constructoras & Fabricables • ATOMIC`,
    description: `${ticket.subtitle} Inversión: ${ticket.setupPrice} ${ticket.monthlyPrice}.`,
  }
}

export default async function TicketDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const ticket = getTicketBySlug(slug)

  if (!ticket) {
    notFound()
  }

  return <TicketDetailClient ticket={ticket} />
}
