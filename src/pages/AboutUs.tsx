import { TRUST_FEATURES } from '../data/siteData';

export default function AboutUs() {
  return (
    <div className="bg-white py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h1 className="text-4xl font-bold text-[#14171C]">About Us</h1>

        <div className="mt-8 space-y-4 text-sm leading-relaxed text-gray-700">
          <p>
            Vijay Services is a home appliance repair and service company that specializes in
            servicing all major brands of appliances. We are based in Kolkata, India and have been
            providing our services to customers for over 15 years.
          </p>
          <p>
            We have a team of highly qualified technicians who can handle any job from simple
            repairs to major overhauls. Our technicians are well trained in all aspects of home
            appliance repair and maintenance so they can give you an honest assessment of your
            problem and offer solutions that work best for you.
          </p>
          <p>
            We pride ourselves on being able to provide quality workmanship at competitive prices.
            Our prices are fixed for all types of jobs, so there are no hidden costs or unexpected
            charges when you hire us!
          </p>
        </div>

        <div className="mt-12 grid gap-10 text-center sm:grid-cols-3">
          {TRUST_FEATURES.map((feat) => (
            <div key={feat.title} className="flex flex-col items-center">
              <img src={feat.image} alt={feat.title} className="h-24 w-24 object-contain" />
              <h2 className="mt-4 text-lg font-bold text-[#14171C]">{feat.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{feat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
