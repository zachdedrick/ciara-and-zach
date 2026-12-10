import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import PageHeader from '../components/PageHeader'
import PhotoPlaceholder from '../components/PhotoPlaceholder'
import SlideCarousel from '../components/SlideCarousel'
import IrelandMap from '../components/IrelandMap'
import { BusIcon, CarIcon, GolfIcon, MapPinIcon, TrainIcon, UtensilsIcon } from '../components/icons'
import cliffsOfMoher from '../assets/photos/cliffs-of-moher.jpg'
import howthCouple from '../assets/photos/howth-couple.jpg'
import newgrange from '../assets/photos/newgrange.jpg'
import carrickARedeCoast from '../assets/photos/carrick-a-rede-coast.jpg'
import giantsCauseway from '../assets/photos/giants-causeway.jpg'
import dunluceCastle from '../assets/photos/dunluce-castle.webp'
import giantsCausewaySign from '../assets/photos/giants-causeway-sign.jpg'
import kerryTown from '../assets/photos/kerry-town.jpg'
import dingleHarbour from '../assets/photos/dingle-harbour.jpg'
import dingleBabyLambSign from '../assets/photos/dingle-baby-lamb-sign.jpg'
import ringOfKerryCliffs from '../assets/photos/ring-of-kerry-cliffs.jpg'
import lahinchGolfDunes from '../assets/photos/lahinch-golf-dunes.jpg'
import lahinchGolfGreen from '../assets/photos/lahinch-golf-green.jpg'
import golfCourseGroup from '../assets/photos/golf-course-group.jpg'
import golfClockTowerGroup from '../assets/photos/golf-clock-tower-group.jpg'
import golfTripCliffsGroup from '../assets/photos/golf-trip-cliffs-group.jpg'
import cliffsOfMoherBoys from '../assets/photos/gallery-cliffs-of-moher-boys.jpg'
import galwayFlagsStreet from '../assets/photos/galway-flags-street.jpg'
import galwayAranCliffs from '../assets/photos/galway-aran-cliffs.jpg'

const GOLF_COURSES = [
  { src: lahinchGolfDunes, alt: 'Lahinch Golf Club, Co. Clare' },
  { src: lahinchGolfGreen, alt: 'Lahinch Golf Club, Co. Clare' },
  { src: golfCourseGroup, alt: 'A round of golf on the Co. Clare coast', objectPosition: '50% 25%' },
  { src: golfClockTowerGroup, alt: 'The lads at Lahinch Golf Club', objectPosition: '50% 35%' },
  { src: golfTripCliffsGroup, alt: 'The lads on the Co. Clare coast' },
]

const DUBLIN_DINNER = ['Chez Max', 'Café en Seine', 'Dunne & Crescenzi', 'Caffe Di Napoli', 'Ivy Dublin', 'Ivy Asia']

const DUBLIN_LUNCH = ['Madeline Café at Alliance Française', 'Tang', 'Fallon & Byrne']

const WEST_COAST = [
  {
    name: 'Cliffs of Moher',
    county: 'Co. Clare',
    driveTime: 'about 55 min from Shannon',
    description: 'Beautiful cliff views in Co. Clare, about an hour from Shannon Airport.',
    photos: [cliffsOfMoher, cliffsOfMoherBoys],
  },
  {
    name: 'Galway',
    county: 'Co. Galway',
    driveTime: 'about 1h 20m from Shannon',
    description:
      'A lively, colourful city with some of the best pubs, live music, and food in Ireland. Take the ferry over to the Aran Islands and rent bikes for about €15 to ride around and see all the views.',
    photos: [galwayFlagsStreet, galwayAranCliffs],
  },
  {
    name: 'Dingle Peninsula',
    county: 'Co. Kerry',
    driveTime: 'about 2h 15m from Shannon',
    description:
      'Charming harbour town in the southwest of Ireland in Co. Kerry, a stop along the Wild Atlantic Way.',
    photos: [dingleHarbour, dingleBabyLambSign],
  },
  {
    name: 'Ring of Kerry',
    county: 'Co. Kerry',
    driveTime: 'about 1.5h from Shannon to Killarney',
    description:
      'A 111-mile loop of coastal views, mountains, and little villages. Give yourself a full day to do it properly.',
    photos: [kerryTown, ringOfKerryCliffs],
  },
]

export default function ThingsToDo() {
  return (
    <div>
      <PageHeader title="Exploring Ireland" subtitle="Making the most of your trip" />

      <div className="mx-auto max-w-5xl px-4 py-16 space-y-16">
        <Reveal className="flex justify-center">
          <IrelandMap className="w-full max-w-xs sm:max-w-sm" />
        </Reveal>

        <Reveal as="section">
          <h2 className="font-display text-center text-2xl text-ivy-800">If You Have a Couple of Days</h2>
          <p className="text-center text-sm uppercase tracking-wide text-gold-600">Dublin</p>

          <p className="mx-auto max-w-2xl text-center text-lg text-ivy-700">
            Dublin has plenty of museums, shops and things to do if you only have a day or two. We highly suggest
            walking through the college campus of Trinity and checking out the National Gallery!
          </p>

          <div className="mx-auto mt-8 max-w-2xl space-y-4">
            <div className="overflow-hidden rounded-lg border border-ivy-100">
              <div className="grid items-center sm:grid-cols-[160px_1fr]">
                <div className="aspect-[4/3] sm:aspect-square">
                  <PhotoPlaceholder src={howthCouple} alt="Ciara & Zach in Howth" />
                </div>
                <div className="flex items-start gap-3 p-5">
                  <TrainIcon className="mt-0.5 h-6 w-6 shrink-0 text-gold-600" />
                  <div className="space-y-2 text-ivy-700">
                    <h3 className="font-display text-lg text-ivy-800">A Day Trip to Howth</h3>
                    <p>
                      An afternoon spent in Howth, just outside Dublin, is well worth the trip. Hop on the DART
                      from Tara Street or Connolly Station &mdash; it&rsquo;s about 30 minutes and drops you right
                      at the harbour.
                    </p>
                    <p>
                      Walk the Howth Cliff Walk, enjoy some fish and chips on the pier and end the day with a pint
                      before heading back into Dublin.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-ivy-100 p-5">
              <div className="flex items-start gap-3">
                <UtensilsIcon className="mt-0.5 h-6 w-6 shrink-0 text-gold-600" />
                <div className="w-full">
                  <h3 className="font-display text-lg text-ivy-800">Recommended Dublin Restaurants</h3>
                  <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-sm uppercase tracking-wide text-gold-600">Dinner</p>
                      <ul className="mt-1 space-y-1 text-ivy-700">
                        {DUBLIN_DINNER.map((name) => (
                          <li key={name}>{name}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-wide text-gold-600">Lunch</p>
                      <ul className="mt-1 space-y-1 text-ivy-700">
                        {DUBLIN_LUNCH.map((name) => (
                          <li key={name}>{name}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-ivy-100">
              <div className="grid grid-cols-2 gap-0.5 sm:grid-cols-4">
                <div className="aspect-square">
                  <PhotoPlaceholder src={carrickARedeCoast} alt="The Antrim coast, Northern Ireland" />
                </div>
                <div className="aspect-square">
                  <PhotoPlaceholder src={giantsCauseway} alt="Giant's Causeway, Co. Antrim" />
                </div>
                <div className="aspect-square">
                  <PhotoPlaceholder src={dunluceCastle} alt="Dunluce Castle, Co. Antrim" />
                </div>
                <div className="aspect-square">
                  <PhotoPlaceholder src={giantsCausewaySign} alt="Ciara and her sisters at the Giant's Causeway" />
                </div>
              </div>
              <div className="flex items-start gap-3 p-5">
                <CarIcon className="mt-0.5 h-6 w-6 shrink-0 text-gold-600" />
                <div className="space-y-2 text-ivy-700">
                  <h3 className="font-display text-lg text-ivy-800">Belfast &amp; Northern Ireland</h3>
                  <p>
                    Giant&rsquo;s Causeway, Dunluce Castle, the Titanic Museum and Carrick-a-Rede Rope Bridge are
                    a few famous spots to check out if you&rsquo;re exploring Northern Ireland for a couple days!
                  </p>
                  <p>The Merchant Hotel in Belfast is a great place to stay if looking for accommodation.</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal as="section">
          <h2 className="font-display text-center text-2xl text-ivy-800">If You Have a Week</h2>
          <p className="text-center text-sm uppercase tracking-wide text-gold-600">The Southwest &amp; West Coast</p>

          <p className="mx-auto max-w-2xl text-center text-lg text-ivy-700">
            If you&rsquo;re extending your trip, we highly recommend flying into Shannon and exploring the West
            Coast of Ireland.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {WEST_COAST.map((spot) => (
              <div key={spot.name} className="overflow-hidden rounded-lg border border-ivy-100 shadow-sm">
                {spot.photos.length > 1 ? (
                  <div className="grid grid-cols-2 gap-0.5">
                    {spot.photos.map((photo, index) => (
                      <div key={index} className="aspect-square">
                        <PhotoPlaceholder src={photo} alt={`Photo of ${spot.name}`} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="aspect-[16/9]">
                    <PhotoPlaceholder src={spot.photos[0]} alt={`Photo of ${spot.name}`} />
                  </div>
                )}
                <div className="p-5">
                  <h3 className="font-display text-xl text-ivy-800">{spot.name}</h3>
                  <p className="text-sm uppercase tracking-wide text-gold-600">{spot.county}</p>
                  <p className="mt-2 text-sm text-ivy-700">{spot.description}</p>
                  <p className="mt-2 text-xs italic text-ivy-600/70">{spot.driveTime}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 mx-auto max-w-xl overflow-hidden rounded-lg border border-ivy-100 shadow-sm">
            <SlideCarousel photos={GOLF_COURSES} />
            <div className="p-5">
              <div className="flex items-start gap-3">
                <GolfIcon className="mt-0.5 h-6 w-6 shrink-0 text-gold-600" />
                <div>
                  <h3 className="font-display text-xl text-ivy-800">Golfing in Ireland</h3>
                  <p className="mt-2 text-sm text-ivy-700">
                    If you want to fit in a round while you&rsquo;re here, Ireland has no shortage of world-class
                    links courses &mdash; Lahinch in Co. Clare is a great option near Shannon, and Royal County
                    Down, Portmarnock, and Ballybunion are all worth the detour if you have the time. Book tee
                    times well ahead.
                  </p>
                  <p className="mt-2 text-sm italic text-ivy-600">
                    If you&rsquo;re unsure where to play, reach out to the groom for some golf recs!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal as="section">
          <h2 className="font-display text-center text-2xl text-ivy-800">Coming Straight to Glaslough</h2>

          <p className="mx-auto max-w-2xl text-center text-lg text-ivy-700">
            Flying directly into Dublin and heading straight up to us? We&rsquo;re so excited to see you! Take the{' '}
            <Link to="/travel" className="underline hover:text-gold-600">
              bus or rent a car
            </Link>{' '}
            up to Glaslough.
          </p>

          <div className="mx-auto mt-8 grid max-w-2xl gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-ivy-100 p-5">
              <div className="flex items-start gap-3">
                <BusIcon className="mt-0.5 h-6 w-6 shrink-0 text-gold-600" />
                <p className="text-ivy-700">
                  See the{' '}
                  <Link to="/travel" className="underline hover:text-gold-600">
                    Travel page
                  </Link>{' '}
                  for the Dublin Airport to Monaghan bus.
                </p>
              </div>
            </div>
            <div className="rounded-lg border border-ivy-100 p-5">
              <div className="flex items-start gap-3">
                <CarIcon className="mt-0.5 h-6 w-6 shrink-0 text-gold-600" />
                <p className="text-ivy-700">It&rsquo;s about a 1.5&ndash;2 hour drive from Dublin, mostly via the N2.</p>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-4 max-w-2xl overflow-hidden rounded-lg border border-ivy-100">
            <div className="grid items-center sm:grid-cols-[160px_1fr]">
              <div className="aspect-[4/3] sm:aspect-square">
                <PhotoPlaceholder src={newgrange} alt="Newgrange, Co. Meath" />
              </div>
              <div className="flex items-start gap-3 p-5">
                <MapPinIcon className="mt-0.5 h-6 w-6 shrink-0 text-gold-600" />
                <p className="text-ivy-700">
                  Stop at Newgrange on the way up to Glaslough &mdash; a 5,000-year-old tomb older than the Pyramids
                  and Stonehenge. Book tickets in advance for the tour, it&rsquo;s about halfway between Dublin and
                  Glaslough and well worth the detour if you have the time!
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
