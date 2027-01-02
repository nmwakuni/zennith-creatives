import type { Metadata } from 'next'
import Link from 'next/link'
import { CastPicture } from '@/components/site/CastPicture'
import { PageTop } from '@/components/site/PageTop'
import { SiteFooter } from '@/components/site/SiteFooter'
import { footloose, type Picture } from '@/data/work'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'What we do',
  description:
    'The site your customers find, the booking they make, the M-Pesa or card payment, and the screens your team uses afterwards.',
}

interface Step {
  title: string
  text: string
  picture: Picture
  /** How wide the picture gets, as a Tailwind class and an image size hint. */
  width: string
  sizes: string
}

const steps: Step[] = [
  {
    title: 'Someone finds you',
    text: 'They’re probably on a phone. We build a site that shows what you sell and says what it costs, and lets people narrow it down by price or length instead of scrolling through everything.',
    picture: {
      ...footloose.phonePicture,
      src: '/work/footloose-tour-phone.webp',
      alt: 'A camel safari on the Footloose Adventures site, on a phone',
    },
    width: 'max-w-[300px]',
    sizes: '300px',
  },
  {
    title: 'They book',
    text: 'The price adds up while they choose, so there’s nothing to work out and nothing to argue about later. When a date is taken, nobody else can book it.',
    picture: {
      src: '/work/booking-panel.webp',
      alt: 'The booking panel on Horizon Hunt Safaris, showing the number of people, the price each and the total',
      width: 592,
      height: 764,
    },
    width: 'max-w-[400px]',
    sizes: '400px',
  },
  {
    title: 'They pay',
    text: 'M-Pesa sends a prompt to their phone, and cards work too. We keep a record of every attempt. When a customer says the money has left their account, you can look it up while they’re still on the line.',
    picture: {
      src: '/work/find-a-payment.webp',
      alt: 'A search box in Brixa HMIS that finds a payment by receipt number, M-Pesa code or name',
      width: 422,
      height: 305,
    },
    width: 'max-w-[422px]',
    sizes: '422px',
  },
  {
    title: 'Your team takes it from there',
    text: 'Bookings and payments arrive in one place, on screens made for the person using them. At closing time the day’s takings are already added up, with M-Pesa, cash and card shown apart.',
    picture: {
      src: '/work/takings.webp',
      alt: 'A takings report in Brixa HMIS, with sample amounts for M-Pesa, cash, card and bank',
      width: 1366,
      height: 768,
    },
    width: 'max-w-[760px]',
    sizes: '(min-width: 1024px) 760px, 100vw',
  },
]

export default function ServicesPage() {
  return (
    <>
      <main>
        <PageTop
          // The invisible joiner keeps “M-Pesa” on one line.
          title={'From the first click to the M-\u2060Pesa receipt.'}
          titleClassName="max-w-[17ch]"
        >
          <p className="mt-12 max-w-[46ch] text-xl leading-snug sm:text-2xl sm:leading-snug">
            We build everything a booking passes through. Take all of it, or
            just the part you’re missing.
          </p>
        </PageTop>

        <ol className="grid gap-y-28 overflow-hidden px-5 py-28 sm:px-10 lg:gap-y-40 lg:px-14 lg:py-44">
          {steps.map((step) => (
            <li
              key={step.title}
              className="grid items-center gap-x-20 gap-y-12 lg:grid-cols-[5fr_6fr]"
            >
              <div>
                <h2 className="max-w-[14ch] text-balance font-display text-[clamp(2.1rem,4.4vw,4.2rem)] leading-[1.02] [word-spacing:-0.1em]">
                  {step.title}
                </h2>
                <p className="mt-7 max-w-[44ch] text-xl leading-relaxed">
                  {step.text}
                </p>
              </div>
              <CastPicture
                picture={step.picture}
                sizes={step.sizes}
                outlined
                className={cn('w-full [--height:8px]', step.width)}
              />
            </li>
          ))}
        </ol>

        <section className="px-5 pb-28 sm:px-10 lg:px-14 lg:pb-44">
          <h2 className="max-w-[20ch] text-balance font-display text-[clamp(1.9rem,3.4vw,3.2rem)] leading-[1.05] [word-spacing:-0.1em]">
            Not everyone sells by the booking.
          </h2>
          <div className="mt-8 max-w-[58ch] text-xl leading-relaxed">
            <p>
              We also build software for the work itself. School office keeps
              fees, marks and report cards together. Brixa HMIS follows a
              patient from the front desk to the cashier. TourOps runs the back
              office of a tour company. If your trade has its own way of doing
              things, the software should follow it.
            </p>
            <Link
              href="/work"
              className="mt-6 inline-block py-1 font-medium underline decoration-2 underline-offset-4 hover:decoration-4"
            >
              See all our work
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
