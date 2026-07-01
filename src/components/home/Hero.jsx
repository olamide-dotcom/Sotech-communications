import { Link } from "react-router-dom";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { FiArrowRight, FiZap } from "react-icons/fi";

const slides = [
  {
    title: "SO TECH COMMUNICATIONS",
    text: "Premium iPhones, Samsung flagships, laptops, and accessories with genuine support in Nigeria.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1600&q=85",
  },
  {
    title: "Flagship Devices. Clear Prices.",
    text: "Shop verified devices, warranty options, and quick WhatsApp checkout without payment gateway stress.",
    image: "https://images.unsplash.com/photo-1606041011872-596597976b25?auto=format&fit=crop&w=1600&q=85",
  },
  {
    title: "Work, Play, Create.",
    text: "MacBooks, Windows laptops, wearables, power banks, chargers, cases, and audio gear ready for delivery.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=85",
  },
];

export default function Hero() {
  return (
    <section className="hero">
      <Swiper modules={[Autoplay, Pagination]} pagination={{ clickable: true }} autoplay={{ delay: 4200 }} loop>
        {slides.map((slide) => (
          <SwiperSlide key={slide.title}>
            <div className="hero-slide">
              <img src={slide.image} alt="" />
              <div className="hero-overlay" />
              <div className="hero-content">
                <h1>{slide.title}</h1>
                <p>{slide.text}</p>
                <div className="hero-actions">
                  <Link to="/shop" className="btn btn-light">Shop Now <FiArrowRight /></Link>
                  <Link to="/deals" className="btn btn-glass">Explore Deals <FiZap /></Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
