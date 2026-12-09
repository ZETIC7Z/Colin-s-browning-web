import { notFound, redirect } from 'next/navigation'

export default async function BookDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (slug !== 'a-leopard-on-my-roof') notFound()
  redirect('/site/books/a-leopard-on-my-roof.html')
}
