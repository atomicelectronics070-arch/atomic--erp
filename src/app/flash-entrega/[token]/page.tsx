import EntregaClient from "./EntregaClient"

export const dynamic = "force-dynamic"

export default async function FlashEntregaPage({
  params,
}: {
  params: Promise<{ token: string }>
}) {
  const { token } = await params
  return <EntregaClient token={token} />
}
