import type { ReactNode } from 'react'
import Reveal from '../components/Reveal'
import PageHeader from '../components/PageHeader'
import { MapPinIcon } from '../components/icons'
import castleAerial from '../assets/watercolor/castle-leslie-aerial.jpg'
import cathedralPhoto from '../assets/watercolor/cathedral-armagh.jpg'
import coachHousePub from '../assets/watercolor/coach-house-pub.jpg'
import glydeInnAnnagassan from '../assets/watercolor/glyde-inn-annagassan.jpg'

function mapsUrl(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
}

function EventCard({
  time,
  title,
  address,
  children,
  visual,
  imageSide = 'left',
  layout = 'grid',
}: {
  time: string
  title: string
  address?: string
  children: ReactNode
  visual: ReactNode
  imageSide?: 'left' | 'right'
  layout?: 'grid' | 'float'
}) {
  const textBlock = (
    <>
      <p className="text-sm uppercase tracking-[0.2em] text-gold-600">{time}</p>
      <h3 className="font-display mt-1 text-2xl text-ivy-800">{title}</h3>
      {address && (
        <a
          href={mapsUrl(address)}
          target="_blank"
          rel="noreferrer"
          className="mt-1 flex items-center gap-1.5 text-sm text-ivy-700 hover:text-gold-600"
        >
          <MapPinIcon className="h-4 w-4 shrink-0" />
          {address}
        </a>
      )}
      <div className="mt-3 space-y-2 text-ivy-700">{children}</div>
    </>
  )

  if (layout === 'float') {
    return (
      <div className="flow-root">
        <div
          className={`mb-4 aspect-[4/3] overflow-hidden rounded-lg shadow-md sm:w-1/2 ${
            imageSide === 'right' ? 'sm:float-right sm:ml-6' : 'sm:float-left sm:mr-6'
          }`}
        >
          {visual}
        </div>
        {textBlock}
      </div>
    )
  }

  return (
    <div className="grid items-center gap-6 sm:grid-cols-2">
      <div className={`aspect-[4/3] overflow-hidden rounded-lg shadow-md ${imageSide === 'right' ? 'sm:order-2' : ''}`}>
        {visual}
      </div>
      <div>{textBlock}</div>
    </div>
  )
}

export default function Itinerary() {
  return (
    <div>
      <PageHeader title="Itinerary" subtitle="A weekend at Castle Leslie" />

      <div className="mx-auto max-w-4xl px-4 py-16 space-y-16">
        <Reveal as="section">
          <h2 className="font-display text-center text-xl uppercase tracking-[0.25em] text-gold-600">
            Thursday, 19 August
          </h2>

          <EventCard
            time="7:00 PM"
            title="Drinks & Light Bites for Those Around"
            address="Glyde Inn, Annagassan"
            visual={<img src={glydeInnAnnagassan} alt="Glyde Inn, Annagassan" className="h-full w-full object-cover" />}
            imageSide="right"
            layout="float"
          >
            <p>
              For anyone who happens to be in the area on Thursday evening, come join us for drinks and light bites at the
              Glyde Inn, about 40 minutes north of Dublin airport.
            </p>
            <p>
              There are multiple hotels and B&amp;Bs in the area if looking for somewhere to stay on Thursday night
              before heading up to Glaslough on Friday! We&rsquo;d recommend:
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <a
                  href="https://www.fairwayshotel.ie"
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-gold-600"
                >
                  The Fairways Hotel
                </a>{' '}
                (Dundalk, about 15 min north of the Glyde Inn)
              </li>
              <li>
                <a
                  href="https://www.gatewayhotel.ie"
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-gold-600"
                >
                  Gateway Hotel
                </a>{' '}
                (Dundalk, about 15 min north of the Glyde Inn)
              </li>
              <li>
                <a
                  href="https://www.ballymascanlon.com"
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-gold-600"
                >
                  Ballymascanlon Resort
                </a>{' '}
                (about 20 min north of the Glyde Inn)
              </li>
              <li>
                <a
                  href="https://www.nuremore.estate"
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-gold-600"
                >
                  Nuremore Estate
                </a>{' '}
                (about 25 min from the Glyde Inn, on the way to Castle Leslie)
              </li>
            </ul>
            <p>
              For those staying at Castle Leslie Estate or in the Glaslough area on Thursday night, we will arrange
              transportation.
            </p>
          </EventCard>
        </Reveal>

        <Reveal as="section">
          <h2 className="font-display text-center text-xl uppercase tracking-[0.25em] text-gold-600">
            Friday, 20 August
          </h2>

          <EventCard
            time="7:30 PM"
            title="Welcome Party"
            address="The Coach House & Olde Bar, Main Street, Glaslough, Co. Monaghan"
            visual={
              <img src={coachHousePub} alt="The Coach House & Olde Bar, Glaslough" className="h-full w-full object-cover" />
            }
          >
            <p>Kick off the weekend with us at the Coach House &amp; Olde Bar in Glaslough village.</p>
          </EventCard>
        </Reveal>

        <Reveal as="section">
          <h2 className="font-display text-center text-xl uppercase tracking-[0.25em] text-gold-600">
            Saturday, 21 August
          </h2>

          <div className="space-y-12">
            <EventCard
              time="1:00 &ndash; 2:00 PM"
              title="Ceremony"
              address="St. Patrick's Cathedral, 41 Cathedral Road, Armagh, BT61 7QX"
              visual={<img src={cathedralPhoto} alt="St. Patrick's Cathedral, Armagh" className="h-full w-full object-cover" />}
              imageSide="right"
            >
              <p>
                Please join us for the ceremony at St Patrick&rsquo;s Cathedral, about a 25 minute drive from Castle
                Leslie.
              </p>
              <p>Bus transportation will be provided to the ceremony in Armagh from Glaslough. Details to come!</p>
            </EventCard>

            <EventCard
              time="3:00 PM"
              title="Reception"
              address="Castle Leslie Estate, Glaslough, Co. Monaghan"
              visual={<img src={castleAerial} alt="Castle Leslie Estate" className="h-full w-full object-cover" />}
            >
              <p>Buses will bring everyone back to the Castle after the ceremony.</p>
            </EventCard>
          </div>
        </Reveal>

        <Reveal as="section">
          <h2 className="font-display text-center text-xl uppercase tracking-[0.25em] text-gold-600">
            Sunday, 22 August
          </h2>
          <p className="text-center text-ivy-700">
            The Lodge will offer breakfast the next day in Snaffles for those staying on the Estate, and most
            hotels/B&amp;Bs in the area also include breakfast. More details to come!!
          </p>
        </Reveal>
      </div>
    </div>
  )
}
