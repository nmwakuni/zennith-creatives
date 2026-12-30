import Link from 'next/link'

const offers = [
  {
    title: 'Websites that take bookings',
    text: 'Your customers find what they want, choose their dates and pay, without having to phone you first.',
  },
  {
    title: 'M-Pesa and card payments',
    text: 'A prompt on the customer’s phone, and a payment that lands against the right booking or bill.',
  },
  {
    title: 'Software for the people at the counter',
    text: 'Cashiers, bursars, lab staff and tour operators each get screens made for their own job.',
  },
]

export function Offers() {
  return (
    <section className="px-5 pb-28 sm:px-10 lg:px-14 lg:pb-44">
      <h2 className="sr-only">What we do</h2>
      <dl className="grid gap-y-14 lg:gap-y-20">
        {offers.map((offer) => (
          <div
            key={offer.title}
            className="grid gap-x-10 gap-y-3 lg:grid-cols-[7fr_5fr] lg:items-end"
          >
            <dt className="max-w-[18ch] font-display text-[clamp(1.9rem,3.8vw,3.6rem)] leading-[1.05] [word-spacing:-0.1em]">
              {offer.title}
            </dt>
            <dd className="max-w-[42ch] text-lg leading-relaxed">
              {offer.text}
            </dd>
          </div>
        ))}
      </dl>
      <Link
        href="/services"
        className="mt-16 inline-block py-1 text-lg font-medium underline decoration-2 underline-offset-4 hover:decoration-4 lg:mt-24"
      >
        See how a booking runs from start to finish
      </Link>
    </section>
  )
}
