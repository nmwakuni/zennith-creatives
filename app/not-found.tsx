import type { Metadata } from 'next'
import Link from 'next/link'
import { PageTop } from '@/components/site/PageTop'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main>
      <PageTop title="There’s no page here." className="min-h-svh">
        <p className="mt-12 max-w-[40ch] text-xl leading-relaxed">
          The address may have a typo, or the page has moved. Try{' '}
          <Link href="/" className="font-medium underline underline-offset-4">
            the home page
          </Link>{' '}
          or{' '}
          <Link
            href="/work"
            className="font-medium underline underline-offset-4"
          >
            our work
          </Link>
          .
        </p>
      </PageTop>
    </main>
  )
}
