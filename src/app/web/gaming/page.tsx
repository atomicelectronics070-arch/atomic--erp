import AtomicGamingClient from './AtomicGamingClient'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'ATOMIC Gaming • Consolas Certificadas con 2 Años de Garantía | PlayStation, Xbox & Nintendo',
  description: 'Nosotros nos encargamos de buscar las mejores consolas y tú confía en nosotros. Consolas de segunda mano 100% revisadas con pasta térmica nueva, estuches, controles originales y 2 años de garantía.',
  openGraph: {
    title: 'ATOMIC Gaming • Ecosistema de Consolas Certificadas',
    description: 'PlayStation 4 Slim 1TB, PS5, Switch y más con 2 años de garantía. Canal de YouTube & Blog Gaming.',
    images: ['/images/gaming/ps4-slim-1tb-god-of-war.jpg']
  }
}

export default async function GamingEcosystemPage() {
  let dbProducts: any[] = []
  try {
    dbProducts = await prisma.product.findMany({
      where: {
        isDeleted: false,
        isActive: true,
        OR: [
          { sku: { startsWith: 'PS4-' } },
          { sku: { startsWith: 'PS5-' } },
          { provider: 'ATOMIC GAMING' },
          { category: { slug: 'consolas-de-video-juegos' } },
          { category: { slug: 'mandos-para-consolas' } }
        ]
      },
      orderBy: { price: 'asc' }
    })
    // Strict Console & Standalone Controllers Only: exclude accessories, headsets, SSDs, wheels, webcams, cases
    const EXCLUDE_KEYWORDS = [
      'camara', 'cámara', 'webcam', 'web-cam', 'facecam', 'conference', 'decoder',
      'bateria', 'batería', 'estuche', 'pad mouse', 'mouse pad', 'vc-pad',
      'base gamer', 'vaiu', 'ventiladores', 'case ', 'gabinete', 'fuente de poder',
      'teclado', 'c925e', 'monitor', 'kip-120', 'ssd', 'adata', 'headset',
      'audifono', 'audífono', 'turtle beach', 'volante', 'racing wheel', 'mayflash'
    ]
    dbProducts = dbProducts.filter((p: any) => {
      const n = (p.name || '').toLowerCase()
      return !EXCLUDE_KEYWORDS.some(kw => n.includes(kw))
    })

    // Hierarchy Sort: Main Consoles First (PS5, PS4, Pandora), then PlayStation Portal, then Controllers Apart
    dbProducts.sort((a: any, b: any) => {
      const isConsoleA = /playstation [45] slim|playstation 4|ps[45] slim|pandora/i.test(a.name) && !/mando|control|dual/i.test(a.name)
      const isConsoleB = /playstation [45] slim|playstation 4|ps[45] slim|pandora/i.test(b.name) && !/mando|control|dual/i.test(b.name)
      if (isConsoleA && !isConsoleB) return -1
      if (!isConsoleA && isConsoleB) return 1
      return Number(b.price) - Number(a.price)
    })
  } catch (e) {
    console.warn('[GamingEcosystemPage] Error loading products:', e)
  }

  return (
    <AtomicGamingClient initialProducts={JSON.parse(JSON.stringify(dbProducts))} />
  )
}
