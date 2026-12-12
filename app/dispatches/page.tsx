import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { MagazineHeader } from '@/components/magazine-header'
import { MagazineFooter } from '@/components/magazine-footer'

export const revalidate = 60
export const dynamic = 'force-dynamic'

export default async function DispatchesPage() {
  let briefs: any[] | null = null

  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (url && key) {
      const supabase = await createClient()
      const { data } = await supabase
        .from('briefs')
        .select('id, title, vertical, published_at, body')
        .eq('status', 'published')
        .order('published_at', { ascending: false })
        .limit(30)
      briefs = data
    }
  } catch (e) {
    console.error('Supabase error:', e)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0A]">
      <MagazineHeader />

      <main className="flex-grow max-w-[900px] mx-auto w-full px-6 md:px-12 py-12">
        {/* Page header */}
        <div className="border-b border-[#F2EEE4] pb-8 mb-10">
          <Link href="/" className="font-mono text-[10px] tracking-[0.3em] text-[#C5A059] uppercase hover:text-[#0B0B0A] transition-colors">
            ← CityAge Home
          </Link>
          <h1 className="type-title mt-6 tracking-tight">
            Dispatches
          </h1>
          <p className="font-serif italic text-[#B8B2A4] text-lg mt-3">
            Intelligence briefs from the CityAge.
          </p>
        </div>

        {/* Brief list */}
        {briefs && briefs.length > 0 ? (
          <div>
            {briefs.map((brief) => {
              const date = new Date(brief.published_at).toLocaleDateString('en-CA', {
                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
                timeZone: 'America/Toronto'
              })
              const tagline = brief.body
                ?.split('\n')
                .find((line: string) => line.startsWith('*') && line.endsWith('*'))
                ?.replace(/\*/g, '')
                ?.trim()

              return (
                <Link
                  key={brief.id}
                  href={`/dispatches/${brief.id}`}
                  className="block py-8 border-b border-[#2A2824] hover:border-[#2A2824] transition-colors group"
                >
                  <div className="flex items-center gap-4 mb-3">
                    <span className="type-kicker">
                      {brief.vertical}
                    </span>
                    <span className="w-6 h-px bg-[#2A2824]" />
                    <span className="type-meta">
                      {date}
                    </span>
                  </div>
                  <h2 className="type-rail-h text-[#F2EEE4] group-hover:text-[#C5A059] transition-colors mb-2">
                    {brief.title}
                  </h2>
                  {tagline && (
                    <p className="type-deck text-[#8A8475]">
                      {tagline}
                    </p>
                  )}
                </Link>
              )
            })}
          </div>
        ) : (
          <p className="font-serif italic text-[#8A8475] text-lg">
            No published dispatches yet.
          </p>
        )}
      </main>

      <MagazineFooter />
    </div>
  )
}
