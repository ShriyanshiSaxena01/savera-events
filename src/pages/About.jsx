import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm';
import { certificates } from '../data/certificates';
import { founders } from '../data/founders';
import aboutHeroImage from '../../gallary/2.jpeg';
import aboutStoryImage from '../../gallary/4.jpeg';

const values = [
  { title: 'Thoughtful Planning', text: 'We design every celebration with intention, clarity, and quiet confidence.' },
  { title: 'Beautiful Details', text: 'From florals to flow, every touchpoint feels elevated and personal.' },
  { title: 'Meaningful Experiences', text: 'The result is a celebration that feels warm, memorable, and truly yours.' },
];

export default function About() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  useEffect(() => {
    if (selectedCertificate === null) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedCertificate(null);
      if (event.key === 'ArrowRight' && certificates.length > 1) {
        setSelectedCertificate((index) => (index + 1) % certificates.length);
      }
      if (event.key === 'ArrowLeft' && certificates.length > 1) {
        setSelectedCertificate((index) => (index - 1 + certificates.length) % certificates.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCertificate]);

  return (
    <main className="page-shell page-section">
      <section
        className="page-hero"
        style={{ backgroundImage: `linear-gradient(rgba(19, 12, 14, 0.45), rgba(19, 12, 14, 0.45)), url("${aboutHeroImage}")` }}
      >
        <div className="container">
          <p className="eyebrow">ABOUT US</p>
          <h1>The Story Behind Savera</h1>
          <p>
            We design meaningful celebrations with a refined eye for detail, warm hospitality, and unforgettable atmosphere.
          </p>
        </div>
      </section>

      <section className="container about-story">
        <div className="story-copy">
          <p className="eyebrow">OUR STORY</p>
          <h2>Celebrations shaped by feeling, detail, and intention.</h2>
          <p>
            Savera Events was created to make celebration planning feel personal, effortless, and beautifully considered. We believe every event should reflect the people, moments, and emotions at its heart — not just the visual design.
          </p>
          <p>
            Whether it is an intimate gathering or a grand occasion, we approach each project with thoughtful coordination, elevated styling, and a dedication to making every guest feel warmly welcomed.
          </p>
        </div>
        <div className="story-image">
          <img src={aboutStoryImage} alt="Savera Events wedding ceremony setup" />
        </div>
      </section>

      {certificates.length > 0 && (
        <section className="container certificates-section">
          <div className="section-heading align-center">
            <p className="eyebrow">CERTIFICATIONS</p>
            <h2>Our Certificates</h2>
            <p>
              Our commitment to professionalism, quality, and excellence is reflected in our certifications and achievements.
            </p>
          </div>

          <div className="certificates-grid">
            {certificates.map((certificate, index) => (
              <button
                key={certificate.id}
                type="button"
                className="certificate-card"
                aria-label="Preview certificate"
                onClick={() => setSelectedCertificate(index)}
              >
                <img src={certificate.src} alt="Certificate" loading="lazy" />
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="container founders-section">
        <div className="section-heading align-center">
          <p className="eyebrow">THE PEOPLE BEHIND THE MAGIC</p>
          <h2>The People Behind the Magic</h2>
        </div>

        <div className="founders-grid">
          {founders.map((founder) => (
            <article key={founder.id} className="founder-card">
              <img src={founder.image} alt={founder.name} />
              <div className="founder-content">
                <h3>{founder.name}</h3>
                <p className="role">{founder.role}</p>
                <p>{founder.intro}</p>
                <a href={founder.social}>Connect</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container philosophy-section">
        <div className="section-heading align-center">
          <p className="eyebrow">OUR PHILOSOPHY</p>
          <h2>Designing celebrations with heart and intention</h2>
        </div>

        <div className="philosophy-grid">
          {values.map((value) => (
            <div key={value.title} className="philosophy-card">
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container contact-form-wrap">
        <EnquiryForm />
      </section>

      {selectedCertificate !== null && certificates[selectedCertificate] && (
        <div className="certificate-lightbox" onClick={() => setSelectedCertificate(null)}>
          <div
            className="certificate-lightbox-content"
            role="dialog"
            aria-modal="true"
            aria-label="Certificate preview"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="certificate-lightbox-close"
              onClick={() => setSelectedCertificate(null)}
              aria-label="Close certificate preview"
            >
              <X size={20} />
            </button>
            {certificates.length > 1 && (
              <>
                <button
                  type="button"
                  className="certificate-lightbox-nav prev"
                  onClick={() => setSelectedCertificate((index) => (index - 1 + certificates.length) % certificates.length)}
                  aria-label="Previous certificate"
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  className="certificate-lightbox-nav next"
                  onClick={() => setSelectedCertificate((index) => (index + 1) % certificates.length)}
                  aria-label="Next certificate"
                >
                  <ArrowRight size={18} />
                </button>
              </>
            )}
            <img src={certificates[selectedCertificate].src} alt="Certificate" />
          </div>
        </div>
      )}
    </main>
  );
}
