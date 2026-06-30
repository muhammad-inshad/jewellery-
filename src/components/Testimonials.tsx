import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Eleanor Vance",
    text: "The craftsmanship is unparalleled. My engagement ring catches the light beautifully from every angle.",
  },
  {
    id: 2,
    name: "Sophia Laurent",
    text: "A seamless shopping experience. The packaging alone felt like receiving a treasure.",
  },
  {
    id: 3,
    name: "James Sterling",
    text: "I bought a necklace for my wife's anniversary, and she hasn't taken it off since. Truly timeless.",
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-beige/50 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-gray-dark">Client Experiences</h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {testimonials.map((t) => (
            <div key={t.id} className="flex flex-col items-center">
              <div className="flex gap-1 mb-6 text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="font-serif italic text-gray-dark text-lg mb-6 leading-relaxed">
                "{t.text}"
              </p>
              <h4 className="font-sans uppercase tracking-widest text-xs font-bold text-gray-dark">
                — {t.name}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
