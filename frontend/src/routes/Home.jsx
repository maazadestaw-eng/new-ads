import React from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, Globe, MessageSquare, Smartphone, Users, Eye, Video, Calendar, TrendingUp, Maximize, Shield } from 'lucide-react';

const Navbar = () => (
  <nav style={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 0%',
    backgroundColor: 'transparent',
    color: 'white',
    position: 'sticky',
    top: 0,
    zIndex: 100
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#fff', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{ width: '26px', height: '26px', backgroundColor: '#e3292e', borderRadius: '4px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#fff', fontSize: '10px', fontWeight: 'bold', fontFamily: 'sans-serif' }}>
          አሚኮ
        </div>
      </div>
      <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#e3292e' }}>AMECO digital ads system</span>
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: '30px', fontSize: '0.9rem' }}>
 <Link
          to="/"
          className="py-1 px-3 text-lg text-white hover:text-sky-300 rounded-2xl hover:bg-slate-700 transition duration-300"
        >
          Home
        </Link>
         <Link
                  to="/about"
                  className="py-1 px-3 text-lg text-white hover:text-sky-300 rounded-2xl hover:bg-slate-700 transition duration-300"
                >
                  About Us
                </Link>
        <Link
                  to="/contactus"
                  className="py-1 px-3 text-lg text-white hover:text-sky-300 rounded-2xl hover:bg-slate-700 transition duration-300"
                >
                  Contact
                </Link>
      <Link to="/login" style={{ color: 'white', textDecoration: 'none', marginLeft: '10px', fontWeight: 'bold' }}>Log In</Link>
      
    </div>
  </nav>
);

const HeroSection = () => (
  <section style={{
    background: 'linear-gradient(135deg, #1f4037 0%, #48b19a 100%)',
    color: 'white',
    padding: '100px 5%',
    minHeight: '70vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden'
  }}>
    <div style={{ maxWidth: '800px', zIndex: 2 }}>
      <h1 style={{ fontSize: '3.5rem', marginBottom: '20px', fontWeight: '700', lineHeight: 1.2 }}>
        Powerful ad serving platforms
      </h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '20px', opacity: 0.9 }}>
        (For buyers, advertisers, agencies, ad networks, and trading desks)
      </p>
      <p style={{ color: '#aaa', fontSize: '1.2rem', marginBottom: '40px' }}>Our mission is to help our partners succeed.</p>

      <Link to="/register" style={{
          backgroundColor: '#e3292e',
          color: 'white',
          textDecoration: 'none',
          padding: '15px 40px',
          borderRadius: '30px',
          fontSize: '1.1rem',
          fontWeight: 'bold',
          display: 'inline-block',
          transition: 'all 0.3s',
          boxShadow: '0 4px 15px rgba(227, 41, 46, 0.4)'
        }}>Request a demo</Link>
    </div>

    {/* Abstract shape representing the angle in the photo */}
    <div style={{
      position: 'absolute',
      right: '-10%',
      top: '-20%',
      width: '600px',
      height: '600px',
      backgroundColor: '#2dad69',
      transform: 'rotate(-45deg)',
      zIndex: 1,
      opacity: 0.1
    }}></div>
  </section>
);

const OurValuesSection = () => (
  <section style={{ padding: '80px 5%', backgroundColor: '#bce5d2', textAlign: 'center' }}>
    <h2 style={{ fontSize: '2.5rem', color: '#222', marginBottom: '50px' }}>Our values</h2>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', maxWidth: '1200px', margin: '0 auto' }}>

      {/* Card 1 */}
      <div style={{ backgroundColor: '#a9bbb6', padding: '40px 30px', borderRadius: '16px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '20px', cursor: 'pointer', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.06)'; e.currentTarget.style.transition = 'all 0.3s ease'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.02)'; }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px', color: '#444' }}><TrendingUp size={32} /></div>
        <h3 style={{ fontSize: '1.4rem', color: '#333', margin: 0, textAlign: 'center' }}>Innovation & Leadership</h3>
        <p style={{ color: '#666', fontSize: '0.95rem', lineHeight: 1.6, margin: 0, textAlign: 'center' }}>Digital Ad Systems always stays at the forefront of innovations because this is the best way to ensure that our clients are growing their business with the most advanced technologies.</p>
      </div>

      {/* Card 2 */}
      <div style={{ backgroundColor: '#ddece7', padding: '40px 30px', borderRadius: '16px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '20px', cursor: 'pointer', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.06)'; e.currentTarget.style.transition = 'all 0.3s ease'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.02)'; }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px', color: '#444' }}><Users size={32} /></div>
        <h3 style={{ fontSize: '1.4rem', color: '#333', margin: 0, textAlign: 'center' }}>People-based Approach</h3>
        <p style={{ color: '#666', fontSize: '0.95rem', lineHeight: 1.6, margin: 0, textAlign: 'center' }}>Your needs are the #1 priority for us that's why we employ an in-house team of professionals who assist you, answer your questions, and help your business grow.</p>
      </div>

      {/* Card 3 */}
      <div style={{ backgroundColor: '#b7aaaa', padding: '40px 30px', borderRadius: '16px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '20px', cursor: 'pointer', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.06)'; e.currentTarget.style.transition = 'all 0.3s ease'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.02)'; }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px', color: '#444' }}><Maximize size={32} /></div>
        <h3 style={{ fontSize: '1.4rem', color: '#333', margin: 0, textAlign: 'center' }}>Flexibility</h3>
        <p style={{ color: '#666', fontSize: '0.95rem', lineHeight: 1.6, margin: 0, textAlign: 'center' }}>We choose the effectiveness of your business over everything else. We experiment, adapt, and invent if our clients require this.</p>
      </div>

      {/* Card 4 */}
      <div style={{ backgroundColor: '#a59999', padding: '40px 30px', borderRadius: '16px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '20px', cursor: 'pointer', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.06)'; e.currentTarget.style.transition = 'all 0.3s ease'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.02)'; }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px', color: '#444' }}><Shield size={32} /></div>
        <h3 style={{ fontSize: '1.4rem', color: '#333', margin: 0, textAlign: 'center' }}>Transparency & Data Responsibility</h3>
        <p style={{ color: '#666', fontSize: '0.95rem', lineHeight: 1.6, margin: 0, textAlign: 'center' }}>We support the global movement towards better user privacy, that's why our programmatic solutions are GDPR and CCPA-friendly, transparent and free of hidden charges or third-party fees.</p>
      </div>
    </div>
  </section>
);

const AmecoStatsSection = () => (
  <section style={{ padding: '80px 5%', backgroundColor: '#4d8a6d' }}>
    <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '40px' }}>

      {/* Left Column: Description & Links */}
      <div style={{ flex: 1, minWidth: '300px' }}>
        <h2 style={{ fontSize: '2.2rem', color: '#222', margin: '0 0 20px 0' }}>Amhara Media Corporation</h2>
        <p style={{ fontSize: '1rem', color: '#555', lineHeight: 1.6, marginBottom: '15px' }}>
          AMECO is a news, documentary and entertainment media that strives for the betterment of the life of the people since 1987 E.C.
        </p>
        <p style={{ fontSize: '1rem', color: '#555', lineHeight: 1.6, marginBottom: '30px' }}>
          AMECO also strives for better togetherness and freedom of the people.
        </p>

        <h3 style={{ fontSize: '1.2rem', color: '#333', marginBottom: '15px' }}>Official Links</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
          {/* Interactive Links */}
          <a href="https://facebook.com/AmharaMediaCorporation" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#1877f2', fontWeight: '600', padding: '10px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <Globe size={18} /> Facebook
          </a>
          <a href="https://t.me/AmharaMassMedia" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#0088cc', fontWeight: '600', padding: '10px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <MessageSquare size={18} /> Telegram
          </a>
          <a href="https://x.com/AMECOONLINE" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#000', fontWeight: '600', padding: '10px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <Globe size={18} /> X (Twitter)
          </a>
          <a href="https://tiktok.com/@ameco.et" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#000', fontWeight: '600', padding: '10px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <PlayCircle size={18} /> TikTok
          </a>
          <a href="https://ameco.et" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#e3292e', fontWeight: '600', padding: '10px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <Globe size={18} /> Website
          </a>
          <a href="https://instagram.com/ameco.et" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#e1306c', fontWeight: '600', padding: '10px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <Smartphone size={18} /> Instagram
          </a>
          <a href="https://www.youtube.com/@AmharaMediaCorporation" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#ff0000', fontWeight: '600', padding: '10px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <PlayCircle size={18} /> YouTube
          </a>
          <a href="https://youtube.com/@amharamediacorporationhibir" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#ff0000', fontWeight: '600', padding: '10px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <PlayCircle size={18} /> AMECO HIBIR
          </a>
          <a href="https://whatsapp.com/channel/0029VaSlZYVCsU9RH9SAKz00" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#25D366', fontWeight: '600', padding: '10px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <MessageSquare size={18} /> WhatsApp
          </a>
        </div>
      </div>

      {/* Right Column: Stats */}
      <div style={{ flex: 1, minWidth: '300px', backgroundColor: '#857c7c', padding: '30px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
        <h3 style={{ fontSize: '1.4rem', color: '#222', margin: '0 0 25px 0' }}>Channel Statistics</h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#f0f4f8', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#4a72b8' }}>
              <Users size={20} />
            </div>
            <div>
              <h4 style={{ margin: 0, fontSize: '1.2rem', color: '#333' }}>799K</h4>
              <span style={{ fontSize: '0.85rem', color: '#777' }}>Subscribers</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#fdf0f0', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#e3292e' }}>
              <Eye size={20} />
            </div>
            <div>
              <h4 style={{ margin: 0, fontSize: '1.2rem', color: '#333' }}>237,618,134</h4>
              <span style={{ fontSize: '0.85rem', color: '#777' }}>Total Views</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#eefcf5', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#2ba84a' }}>
              <Video size={20} />
            </div>
            <div>
              <h4 style={{ margin: 0, fontSize: '1.2rem', color: '#333' }}>45,220</h4>
              <span style={{ fontSize: '0.85rem', color: '#777' }}>Videos</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#fff8e6', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#f1a815' }}>
              <Calendar size={20} />
            </div>
            <div>
              <h4 style={{ margin: 0, fontSize: '1rem', color: '#333' }}>Feb 1, 2016</h4>
              <span style={{ fontSize: '0.85rem', color: '#777' }}>Joined Date</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
);

const ContactSection = () => {
  const [sent, setSent] = React.useState(false);

  return (
    <section style={{ backgroundColor: '#baccde', padding: '50px 5%', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '400px',
        height: '400px',
        backgroundColor: '#1b8a4f',
        borderRadius: '50%',
        zIndex: 1,
        opacity: 0.8,
        boxShadow: '0 0 100px 50px rgba(168, 192, 179, 0.4)'
      }}></div>

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ color: 'white', fontSize: '2.5rem', marginBottom: '20px' }}>Contact Us</h2>

        {sent ? (
          <div style={{ padding: '30px', backgroundColor: '', borderRadius: '12px', color: '#fff', border: '1px solid #2ba84a' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#92b19a' }}>Message Sent!</h3>
            <p style={{ margin: 0 }}>Thank you for reaching out to AMECO. We will get back to you shortly.</p>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' }}>
            <input type="text" required placeholder="*Full name" style={{ background: 'transparent', border: 'none', borderBottom: '1px solid rgba(255,255,255,0.3)', padding: '10px 0', color: 'white', fontSize: '1rem', outline: 'none' }} />
            <input type="email" required placeholder="*Email" style={{ background: 'transparent', border: 'none', borderBottom: '1px solid rgba(255,255,255,0.3)', padding: '10px 0', color: 'white', fontSize: '1rem', outline: 'none' }} />
            <input type="text" placeholder="Phone number" style={{ background: 'transparent', border: 'none', borderBottom: '1px solid rgba(255,255,255,0.3)', padding: '10px 0', color: 'white', fontSize: '1rem', outline: 'none' }} />
            <textarea required placeholder="Description" style={{ background: 'transparent', border: 'none', borderBottom: '1px solid rgba(255,255,255,0.3)', padding: '10px 0', color: 'white', fontSize: '1rem', outline: 'none', minHeight: '80px', resize: 'none' }}></textarea>

            <label style={{ display: 'flex', alignItems: 'center', gap: '50px', color: 'white', cursor: 'pointer', marginTop: '5px' }}>
              <input type="checkbox" required />
              <span>I Agree to Privacy Policy</span>
            </label>

            <button type="submit" style={{
              backgroundColor: 'brown',
              color: '#206a3f',
              border: 'none',
              padding: '10px 10px',
              borderRadius: '50px',
              fontWeight: 'bold',
              alignSelf: 'center',
              marginTop: '50px',
              cursor: 'pointer'
            }}>Send</button>
          </form>
        )}
      </div>
    </section>
  );
};

const FooterSection = () => (
  <footer style={{ backgroundColor: '#131619', color: '#999', padding: '40px 5%', fontSize: '0.9rem', textAlign: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '30px', marginBottom: '20px' }}>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#fff', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
          <div style={{ width: '18px', height: '18px', backgroundColor: '#e3292e', borderRadius: '3px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#fff', fontSize: '8px', fontWeight: 'bold', fontFamily: 'sans-serif' }}>
            አሚኮ
          </div>
        </div>
        <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#e3292e' }}>AMECO digital ads system</span>
      </div>

     
    </div>

    <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px', color: '#666' }}>
      <p style={{ margin: 0 }}>© {new Date().getFullYear()} Amhara Media Corporation. All rights reserved.</p>
    </div>
  </footer>
);

const Home = () => {
  return (
    <div style={{ fontFamily: 'sans-serif', margin: 0, padding: 0 }}>
      {/* Navigation */}
      <Navbar />

      {/* Hero */}
      <HeroSection />

      {/* Our Values Section */}
      <OurValuesSection />

      {/* AMECO Stats Section */}
      <AmecoStatsSection />

      {/* Contact Form Area */}
      <ContactSection />

      {/* Footer */}
      <FooterSection />

      
    </div>
  );
};

export default Home;
