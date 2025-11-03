import ExclusiveOffers from "../components/ExclusiveOffers"
import FeaturedDestination from "../components/FeaturedDestination"
import Hero from "../components/Hero"
import NewsLetter from "../components/NewsLetter"
import RecommendedHotels from "../components/RecommendedHotels"
import Testimonial from "../components/Testimonial"

function Home() {
  return (
    <div>
      <Hero />
      <RecommendedHotels />
      <FeaturedDestination />
      <ExclusiveOffers />
      <Testimonial />
      <NewsLetter />
    </div>
  )
}

export default Home