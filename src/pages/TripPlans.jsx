import Navbar from "../components/layout/Navbar";
import Reviews from "../components/common/Reviews";
import Button from "../components/common/Button.jsx";
import Footer from "../components/layout/Footer";
import Photo1 from "../assets/pokhara/1.webp";
import Photo2 from "../assets/gufaPokhari/reddish-toned-gufa-village-early-260nw-1699830151.webp";

const tripPlans = [
  {
    title: "Pokhara",
    image: Photo1,
    description:
      "Pokhara (Nepali: पोखरा) is a metropolitan city located in central Nepal, which serves as the capital of Gandaki Province. Named the country's 'capital of tourism' it is the second largest city after Kathmandu.",
    distance: "526 km from Itahari",
    reviews: "16 reviews",
    galleryHref: "/pokhara-details",
    detailsHref: "/details",
    busFare: "NPR 1,200 - 1,800",
    busNote: "Approx. one-way ticket from Itahari to Pokhara",
    flightFare: "NPR 6,000 - 12,000",
    flightNote: "Approx. one-way flight from Itahari to Pokhara",
  },
  {
    title: "Gufa Pokhari",
    image: Photo2,
    description:
      "Gufa Pokhari is a quieter hill destination in eastern Nepal, known for cool weather, ridge walks, sunrise views, and a slower mountain pace.",
    distance: "About 150 km from Itahari",
    reviews: "11 reviews",
    galleryHref: "/gufa-pokhari-details",
    detailsHref: "/gufa-pokhari-details",
    busFare: "NPR 1,500 - 2,500",
    busNote: "Approx. one-way bus travel from Itahari to the hill route",
    flightFare: "NPR 7,500 - 13,500",
    flightNote: "Approx. one-way flight to the nearest airport, plus road transfer",
  },
];

function TripPlanCard({ plan }) {
  return (
    <article className="flex flex-col md:flex-row bg-white rounded-xl shadow-lg mx-auto max-w-4xl overflow-hidden group transform transition-all duration-300 hover:-translate-y-1">
      <img
        className="w-full h-64 md:h-auto md:w-80 object-cover shrink-0"
        src={plan.image}
        alt={plan.title}
      />

      <div className="flex-1 flex flex-col justify-between">
        <div className="p-5 md:p-6">
          <h1 className="text-2xl font-semibold text-gray-800 mt-2">
            {plan.title}
          </h1>
          <p className="text-sm md:text-base text-gray-500 mt-2 leading-relaxed">
            {plan.description}
          </p>
        </div>

        <div className="bg-blue-50 p-5 md:p-6 border-t border-blue-100">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-base text-gray-700">
                  <span className="text-gray-900 font-bold">{plan.distance}</span>
                </div>
                <div className="flex items-center mt-1">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-4 h-4 text-green-600 fill-current"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 14 14"
                      >
                        <path d="M6.43 12l-2.36 1.64a1 1 0 0 1-1.53-1.11l.83-2.75a1 1 0 0 0-.35-1.09L.73 6.96a1 1 0 0 1 .59-1.8l2.87-.06a1 1 0 0 0 .92-.67l.95-2.71a1 1 0 0 1 1.88 0l.95 2.71c.13.4.5.66.92.67l2.87.06a1 1 0 0 1 .59 1.8l-2.3 1.73a1 1 0 0 0-.34 1.09l.83 2.75a1 1 0 0 1-1.53 1.1L7.57 12a1 1 0 0 0-1.14 0z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-gray-600 ml-2 text-xs md:text-sm">
                    {plan.reviews}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button href={plan.galleryHref}>Gallery</Button>
                <Button href={plan.detailsHref}>See Details</Button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-blue-100 bg-white/80 px-4 py-3">
                <p className="text-xs uppercase tracking-wide text-gray-500">Bus fare</p>
                <p className="mt-1 text-lg font-bold text-gray-900">{plan.busFare}</p>
                <p className="mt-1 text-sm text-gray-500">{plan.busNote}</p>
              </div>
              <div className="rounded-lg border border-blue-100 bg-white/80 px-4 py-3">
                <p className="text-xs uppercase tracking-wide text-gray-500">Flight fare</p>
                <p className="mt-1 text-lg font-bold text-gray-900">{plan.flightFare}</p>
                <p className="mt-1 text-sm text-gray-500">{plan.flightNote}</p>
              </div>
            </div>

            <div className="text-gray-500 text-xs">
              *Prices are approximate and can change by season, operator, and booking time.
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function TripPlans() {
  return (
    <div className="theme-page min-h-screen bg-gray-100">
      <Navbar />

      <section className="container mx-auto p-4 md:p-10 antialiased space-y-6">
        {tripPlans.map((plan) => (
          <TripPlanCard key={plan.title} plan={plan} />
        ))}
      </section>

      <section className="container mx-auto px-4 md:px-10 pb-10">
        <Reviews />
      </section>
      <Footer />
    </div>
  );
}
