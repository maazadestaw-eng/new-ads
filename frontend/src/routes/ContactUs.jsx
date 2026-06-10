import React from 'react';
import { MoreVertical } from 'lucide-react';
import { Link } from "react-router-dom";

const ProfileLogo = () => (
  <div style={{
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    backgroundColor: '#fff',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    margin: '0 auto 15px auto',
    overflow: 'hidden'
  }}>
    <div style={{
      width: '80px',
      height: '80px',
      backgroundColor: '#e3292e',
      borderRadius: '8px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      color: '#fff',
      fontSize: '24px',
      fontWeight: 'bold',
      fontFamily: 'sans-serif'
    }}>
      አሚኮ
    </div>
  </div>
);

const LinkBox = ({ title, text, iconText, url }) => (
  <div style={{ marginBottom: '20px' }}>
    <p style={{ textAlign: 'center', fontSize: '14px', fontWeight: 'bold', color: '#4a2f2f', marginBottom: '8px' }}>
      {title}
    </p>
    <a href={url || '#'} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
      <div style={{
        backgroundColor: '#fff',
        borderRadius: '8px',
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        cursor: 'pointer'
      }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
        {/* Mock Red Icon Box inside the row */}
        <div style={{
          width: '30px',
          height: '30px',
          backgroundColor: '#e3292e',
          borderRadius: '4px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          color: '#fff',
          fontSize: '10px',
          fontWeight: 'bold'
        }}>
          {iconText || 'አሚኮ'}
        </div>
        <span style={{ color: '#333', fontSize: '15px', textAlign: 'center', flex: 1, paddingRight: '30px' }}>{text}</span>
      </div>
      <MoreVertical size={16} color="#999" />
      </div>
    </a>
  </div>
);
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
        
      <Link to="/login" style={{ color: 'white', textDecoration: 'none', marginLeft: '10px', fontWeight: 'bold' }}>Log In</Link>
      
    </div>
  </nav>
);

const ContactUs = () => {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f6d3d4', // The pinkish background from the image
      padding: '40px 20px',
      fontFamily: 'sans-serif'
    }}>
       <Navbar />
      <div style={{ maxWidth: '400px', margin: '0 auto' }}>
        <ProfileLogo />
        
        <h1 style={{ textAlign: 'center', fontSize: '20px', color: '#4a2f2f', marginBottom: '5px' }}>
          @Amharamediacorporations
        </h1>
        <p style={{ textAlign: 'center', fontSize: '14px', color: '#4a2f2f', marginBottom: '40px' }}>
          @Amhara media Corporation
        </p>

        <LinkBox 
          title="AmharaMediaCorporation" 
          text="facebook" 
          url="https://www.facebook.com"
        />
        
        <LinkBox 
          title="Amhara Media Corporation" 
          text="youtube" 
          url="https://www.youtube.com/channel/UCx8pCDzeiIQaKuVsj46G3Dg"
        />
        
        <LinkBox 
          title="Ameco tiktok" 
          text="ቲክቶክ" 
          url="https://www.tiktok.com"
        />
        
        <LinkBox 
          title="AMECO Entertainment" 
          text="youtube" 
          url="https://www.youtube.com/channel/UCx8pCDzeiIQaKuVsj46G3Dg"
        />
      </div>
    </div>
  );
};

export default ContactUs;
