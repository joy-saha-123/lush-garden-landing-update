import OfferCard from "./OfferCard";
import SectionHeading from "./SectionHeading";
import offerImage from "../assets/offer-image.png";

const offers = [
  { id: 1, title: "Cactus Plant", price: "$45.00", image: offerImage },
  { id: 2, title: "Monstera Deliciosa", price: "$60.00", image: offerImage },
  { id: 3, title: "Snake Plant", price: "$38.00", image: offerImage },
  { id: 4, title: "Fiddle Leaf Fig", price: "$75.00", image: offerImage },
  { id: 5, title: "Aloe Vera", price: "$30.00", image: offerImage },
  { id: 6, title: "Peace Lily", price: "$42.00", image: offerImage },
  { id: 7, title: "ZZ Plant", price: "$48.00", image: offerImage },
  { id: 8, title: "Rubber Plant", price: "$55.00", image: offerImage },
];

const OffersSection = () => {
  return (
    <section id="offers" className="pt-20 md:pt-28 pb-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="text-center pb-10 md:pb-14">
          <SectionHeading heading="What we offer to you" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {offers.map((offer) => (
            <OfferCard
              key={offer.id}
              title={offer.title}
              price={offer.price}
              image={offer.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default OffersSection;