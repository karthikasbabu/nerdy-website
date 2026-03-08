"use client";
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import gsap from "gsap";

const logos = [
  (props: any) => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M13.0964 20.3536L17.6262 22.4473L17.046 27.6527L8.94876 36.8282C4.2486 33.8023 0.898178 28.8615 0 23.108L13.0964 20.3536Z" fill="#15E3FF"></path>
      <path d="M25.183 25.94L31.2414 36.3789C27.992 38.6605 24.0331 40 19.7612 40C18.3744 40 17.0206 39.8587 15.7133 39.59L17.046 27.6527L20.4765 23.7656L25.183 25.94Z" fill="#348DFC"></path>
      <path d="M39.1022 14.881C39.5332 16.5143 39.763 18.2294 39.763 19.9982C39.763 24.1145 38.5192 27.9403 36.3874 31.1207L25.184 25.9405L22.5551 21.4123L25.8574 17.6692L39.1022 14.881Z" fill="#FD4873"></path>
      <path d="M17.046 27.6524L17.0458 27.6527L17.1686 26.552L17.046 27.6524Z" fill="#FFC700"></path>
      <path d="M20.132 0C26.1505 0.109415 31.5194 2.877 35.1148 7.17842L25.8561 17.6694L20.9792 18.6959L18.519 14.4574L20.132 0Z" fill="#FFC700"></path>
      <path d="M18.519 14.4574L17.9745 19.3269L13.0991 20.353L0.514709 14.5347C2.09964 8.94044 6.05794 4.3436 11.2327 1.9007L18.519 14.4574Z" fill="#00E7B9"></path>
    </svg>
  ),
  (props: any) => (
    <svg width="215" height="40" viewBox="0 0 215 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M20 0C25.3043 4.00466e-07 30.3919 2.10669 34.1426 5.85742C34.8157 6.53058 35.4354 7.24719 36 8H20C16.8174 8 13.7651 9.26421 11.5146 11.5146C9.26421 13.7651 8 16.8174 8 20H20L36.9102 9.31934C38.1656 11.3074 39.0611 13.5027 39.5547 15.8027L32 20H40L39.9941 20.4971C39.8669 25.6213 37.776 30.5092 34.1426 34.1426C30.3919 37.8933 25.3043 40 20 40C14.6957 40 9.60815 37.8933 5.85742 34.1426C5.18426 33.4694 4.56459 32.7528 4 32H20C23.1826 32 26.2349 30.7358 28.4854 28.4854C30.5952 26.3755 31.8383 23.5608 31.9854 20.5947L32 20H20L3.08984 30.6787C1.83452 28.6906 0.941002 26.4951 0.447266 24.1953L8 20H0C8.00931e-07 14.6957 2.1067 9.60815 5.85742 5.85742C9.60815 2.1067 14.6957 -5.79361e-10 20 0Z" fill="#0094F7"></path>
      <path d="M92.2744 30.4434C93.2144 32.2056 95.0286 33.3154 97.3672 33.3154C99.7055 33.3152 101.519 32.2055 102.459 30.4434H105.977C104.813 33.9648 101.583 36.3191 97.3672 36.3193C93.1509 36.3193 89.9205 33.9649 88.7568 30.4434H92.2744Z" fill="#003253"></path>
    </svg>
  ),
  (props: any) => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M0 20C0 12.5231 0 8.78461 1.60769 6C2.66091 4.17577 4.17577 2.66091 6 1.60769C8.78461 0 12.5231 0 20 0C27.4769 0 31.2154 0 34 1.60769C35.8242 2.66091 37.3391 4.17577 38.3923 6C40 8.78461 40 12.5231 40 20C40 27.4769 40 31.2154 38.3923 34C37.3391 35.8242 35.8242 37.3391 34 38.3923C31.2154 40 27.4769 40 20 40C12.5231 40 8.78461 40 6 38.3923C4.17577 37.3391 2.66091 35.8242 1.60769 34C0 31.2154 0 27.4769 0 20Z" fill="#00DC33"></path>
    </svg>
  ),
  (props: any) => (
    <svg width="30" height="40" viewBox="0 0 30 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M15 0L20.4545 5.33333L0 25.3333V14.6667L15 0Z" fill="#06D1D4"></path>
      <path d="M2.90827 28.177L15 40L30 25.3334V14.6667L20.4545 5.33337L0 25.3334L0.0041688 25.3375L20.4545 5.33337V20.6667L11.25 29.6667V20.1324L2.90827 28.177Z" fill="#3628A0"></path>
    </svg>
  ),
  (props: any) => (
    <svg width="59" height="38" viewBox="0 0 59 38" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M11.7204 0.398132C17.2432 0.398132 21.7204 4.87529 21.7204 10.3981V27.8981C21.7204 28.3584 22.0935 28.7315 22.5537 28.7315C23.0139 28.7315 23.387 28.3584 23.387 27.8981V10.3981C23.387 4.87528 27.8642 0.398132 33.387 0.398132H46.7204C53.1637 0.398132 58.387 5.62148 58.387 12.0648V16.2445C58.387 19.0514 57.3754 21.7649 55.5371 23.8861L44.1146 37.0648H30.8822L47.9801 17.3366L48.0729 17.2194C48.2767 16.9367 48.387 16.5955 48.387 16.2445V12.0648C48.387 11.1443 47.6409 10.3981 46.7204 10.3981H35.0537V9.5648C35.0537 9.10456 34.6806 8.73147 34.2204 8.73147C33.7601 8.73147 33.387 9.10456 33.387 9.5648V27.0648C33.387 32.5876 28.9099 37.0648 23.387 37.0648H21.7204C16.1975 37.0648 11.7204 32.5876 11.7204 27.0648V9.5648C11.7204 9.10456 11.3473 8.73147 10.887 8.73147C10.4268 8.73147 10.0537 9.10456 10.0537 9.5648V37.0648H0.0537109V10.3981C0.0537109 4.87528 4.53086 0.398132 10.0537 0.398132H11.7204Z" fill="#FC5800"></path>
    </svg>
  ),
  (props: any) => (
    <svg width="49" height="40" viewBox="0 0 49 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M37.3947 40C43.8275 39.8689 49 34.6073 49 28.1389C49 24.9931 47.7512 21.9762 45.5282 19.7518L25.7895 0V12.2771C25.7895 14.3303 26.6046 16.2995 28.0556 17.7514L32.6795 22.3784L32.6921 22.3907L40.4452 30.149C40.697 30.4009 40.697 30.8094 40.4452 31.0613C40.1935 31.3133 39.7852 31.3133 39.5335 31.0613L36.861 28.3871H12.139L9.46655 31.0613C9.21476 31.3133 8.80654 31.3133 8.55476 31.0613C8.30297 30.8094 8.30297 30.4009 8.55475 30.149L16.3079 22.3907L16.3205 22.3784L20.9444 17.7514C22.3954 16.2995 23.2105 14.3303 23.2105 12.2771V0L3.47175 19.7518C1.24882 21.9762 0 24.9931 0 28.1389C0 34.6073 5.17252 39.8689 11.6053 40H37.3947Z" fill="#FF0A0A"></path>
    </svg>
  ),
];

const testimonials = [
  {
    content: "Nerdience transformed our vision into a high-performance digital reality. Their technical expertise and commitment to perfection is unmatched in the industry.",
    author: "Alex Rivers",
    position: "CTO, TechFront Systems",
    initials: "AR"
  },
  {
    content: "The engineered approach Nerdience brings to design is a game-changer. They don't just build apps; they architect scalable ecosystems.",
    author: "Sarah Chen",
    position: "Founder, Quantum Leap Labs",
    initials: "SC"
  },
  {
    content: "Working with them was the best strategic decision we made this year. The transition from our legacy systems to their neural-ready stack was seamless.",
    author: "Marcus Thorne",
    position: "Head of Infrastructure, NexaCorp",
    initials: "MT"
  },
  {
    content: "The level of technical depth and precision Nerdience maintains is truly distinct. Our data intelligence platform now handles 10x the load with zero latency.",
    author: "Elena Vance",
    position: "Principal Architect, Vance Analytics",
    initials: "EV"
  },
  {
    content: "They delivered a cloud architecture that's not only bulletproof but also optimized for cost and performance beyond our expectations.",
    author: "Julian Frost",
    position: "VP Engineering, FrostByte",
    initials: "JF"
  },
  {
    content: "Precision in execution is rare. Nerdience doesn't just promise results; they provide the technical roadmap and execute it flawlessly.",
    author: "Isabella Ortiz",
    position: "Product Director, Stratos AI",
    initials: "IO"
  }
];

const TrustSection: React.FC = () => {
  const logoTickerRef = useRef<HTMLDivElement>(null);
  const testimonialRow1Ref = useRef<HTMLDivElement>(null);
  const testimonialRow2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Logo Ticker
    if (logoTickerRef.current) {
      const scrollWidth = logoTickerRef.current.scrollWidth;
      gsap.to(logoTickerRef.current, {
        x: -scrollWidth / 2,
        duration: 25,
        ease: "none",
        repeat: -1,
      });
    }

    // Testimonial Ticker Row 1 (Left)
    if (testimonialRow1Ref.current) {
      const scrollWidth = testimonialRow1Ref.current.scrollWidth;
      gsap.to(testimonialRow1Ref.current, {
        x: -scrollWidth / 2,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    }

    // Testimonial Ticker Row 2 (Right)
    if (testimonialRow2Ref.current) {
      const scrollWidth = testimonialRow2Ref.current.scrollWidth;
      gsap.fromTo(testimonialRow2Ref.current, 
        { x: -scrollWidth / 2 },
        {
          x: 0,
          duration: 45,
          ease: "none",
          repeat: -1,
        }
      );
    }
  }, []);

  const row1 = testimonials.slice(0, 3);
  const row2 = testimonials.slice(3, 6);

  const TestimonialCard = ({ t }: { t: any }) => (
    <div className="testimonial-marquee-card">
      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={10} className="fill-brand-gold text-brand-gold opacity-80" />
        ))}
      </div>
      <Quote className="text-brand-gold/10 mb-4 w-8 h-8 absolute top-8 right-8" />
      <p className="text-base text-white/70 leading-relaxed mb-8 pr-4">
        "{t.content}"
      </p>
      <div className="flex items-center gap-3 pt-6 border-t border-white/[0.03]">
        <div className="w-8 h-8 rounded-lg bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center font-bold text-brand-gold text-[10px]">
          {t.initials}
        </div>
        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-wider">{t.author}</h4>
          <p className="text-brand-gold/40 text-[9px] uppercase font-bold tracking-widest mt-1">{t.position}</p>
        </div>
      </div>
    </div>
  );

  return (
    <section className="section-container bg-[#0D0D0D]" id="trust" style={{ minHeight: 'auto', paddingBottom: '120px' }}>
      {/* Logos Section */}
      <div className="section-head mb-20 text-center">
        <motion.span 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="section-tag"
        >
          Strategic Backing
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-title mt-4"
        >
          Collaborations that <br /> 
          <span className="text-brand-gold">Drive Global Innovation</span>
        </motion.h2>
      </div>

      <div className="logo-ticker-container mb-12">
        <div className="logo-ticker-track" ref={logoTickerRef}>
          {[...logos, ...logos].map((Logo, idx) => (
            <div key={idx} className="ticker-logo-item">
              <Logo className="max-h-full w-auto" />
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Ticker */}
      <div className="mt-16 mb-6 text-center">
        <h3 className="text-white/40 uppercase tracking-[0.3em] font-bold text-[10px] mb-3">Market Feedback</h3>
        <h4 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">Voices of Distinction</h4>
      </div>

      <div className="space-y-4 mt-2">
        {/* Row 1 - Moves Left */}
        <div className="marquee-container">
          <div className="marquee-track" ref={testimonialRow1Ref}>
            {[...row1, ...row1, ...row1].map((t, idx) => (
              <TestimonialCard key={idx} t={t} />
            ))}
          </div>
        </div>

        {/* Row 2 - Moves Right */}
        <div className="marquee-container">
          <div className="marquee-track" ref={testimonialRow2Ref}>
            {[...row2, ...row2, ...row2].map((t, idx) => (
              <TestimonialCard key={idx} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
