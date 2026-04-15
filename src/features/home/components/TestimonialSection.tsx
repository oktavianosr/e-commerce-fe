import { useRef } from 'react';

interface Testimonial {
  id: number;
  text: string;
  name: string;
  role: string;
  photo: string;
}

const testimonials: Testimonial[] = [
  { id: 1, text: 'Using these templates has boosted my productivity significantly. Highly recommended for all designers!', name: 'Sarah Lopez', role: 'Brand Design Consultant', photo: '/assets/images/photos/photo1.png' },
  { id: 2, text: 'Using these templates has boosted my productivity significantly. Highly recommended for all designers!', name: 'Sarah Lopez', role: 'Brand Design Consultant', photo: '/assets/images/photos/photo1.png' },
  { id: 3, text: 'Using these templates has boosted my productivity significantly. Highly recommended for all designers!', name: 'Michael Chen', role: 'UI/UX Designer', photo: '/assets/images/photos/photo2.png' },
  { id: 4, text: 'Using these templates has boosted my productivity significantly. Highly recommended for all designers!', name: 'Emily Robinson', role: 'Senior Graphic Designer', photo: '/assets/images/photos/photo1.png' },
  { id: 5, text: 'Using these templates has boosted my productivity significantly. Highly recommended for all designers!', name: 'Sarah Lopez', role: 'Brand Design Consultant', photo: '/assets/images/photos/photo1.png' },
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div
      className="bg-[#181818] rounded-[20px] flex mr-5 w-[420px] min-h-[256px] shrink-0 overflow-hidden"
    >
      <div
        className="p-6 flex flex-col w-full gap-[42px] shrink-0 bg-contain bg-no-repeat bg-top"
        style={{ backgroundImage: "url('/assets/images/backgrounds/Testimonials-image.png')" }}
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <img key={i} src="/assets/images/icons/star.svg" alt="star" />
            ))}
          </div>
          <p className="leading-[26px]">{testimonial.text}</p>
        </div>
        <div className="flex gap-[14px] items-center">
          <div className="w-12 h-12 flex shrink-0 rounded-full overflow-hidden">
            <img src={testimonial.photo} className="w-full h-full object-cover" alt={testimonial.name} />
          </div>
          <div className="flex flex-col">
            <p className="font-semibold text-left leading-[170%] bg-clip-text text-transparent bg-gradient-to-r from-[#B05CB0] to-[#FCB16B]">
              {testimonial.name}
            </p>
            <p className="font-semibold text-left text-xs text-belibang-grey">{testimonial.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialSection() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const CARD_WIDTH = 420 + 20; // card width + mr-5

  const scroll = (dir: 'prev' | 'next') => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({ left: dir === 'next' ? CARD_WIDTH : -CARD_WIDTH, behavior: 'smooth' });
  };

  return (
    <section className="mb-[102px] flex flex-col gap-8">
      <div className="container max-w-[1130px] mx-auto flex justify-between items-center">
        <h2 className="font-semibold text-[32px]">
          Customers Are Happy <br />With Our Products
        </h2>
        <div className="flex gap-[14px] items-center">
          <button
            onClick={() => scroll('prev')}
            className="w-10 h-10 shrink-0 rounded-full overflow-hidden rotate-180"
          >
            <img src="/assets/images/icons/circle-arrow-r.svg" alt="prev" />
          </button>
          <button
            onClick={() => scroll('next')}
            className="w-10 h-10 shrink-0 rounded-full overflow-hidden"
          >
            <img src="/assets/images/icons/circle-arrow-r.svg" alt="next" />
          </button>
        </div>
      </div>

      <div className="w-full overflow-x-hidden">
        <div
          ref={carouselRef}
          className="flex overflow-x-auto scroll-smooth"
          style={{ scrollbarWidth: 'none' }}
        >
          {/* Left spacer matching container offset */}
          <div className="flex-shrink-0" style={{ width: 'calc((100vw - 1130px - 20px) / 2)' }} />
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
