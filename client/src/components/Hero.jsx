import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import axios from '../api/axios';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

// import required modules
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';

const Hero = () => {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const fetchSlides = async () => {
      try {
        setLoading(true);
        let endpoint = '/api/hero-slides/featured'; // Default to featured slides for homepage
        const path = location.pathname;

        if (path !== '/') {
          const pageName = path.substring(1);
          endpoint = `/api/hero-slides/page/${pageName}`;
        }
        
        const { data } = await axios.get(endpoint);
        setSlides(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching hero slides:', error);
        setLoading(false);
      }
    };

    fetchSlides();
  }, [location.pathname]);

  if (loading) {
    return <section className="hero-slider-container"><div className="container">Loading...</div></section>;
  }

  if (slides.length === 0) {
    return null; // Don't render anything if there are no slides
  }

  return (
    <section className="hero-slider-container">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        spaceBetween={30}
        effect={'fade'}
        navigation={true}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={slides.length > 1} // Only loop if there is more than one slide
        className="mySwiper"
      >
        {slides.map(slide => (
          <SwiperSlide key={slide._id}>
            <div className="hero-slide-item">
              <img src={`http://localhost:5000${slide.imageUrl}`} alt={slide.title} className="hero-slide-image" />
              <div className="container hero-slide-content">
                <h1 className="hero-title">{slide.title}</h1>
                <p className="hero-subtitle">{slide.subtitle}</p>
                {slide.link && (
                  <Link to={slide.link} className="btn btn-primary">Shop Now</Link>
                )}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Hero;