import React from 'react';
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
                  to="/contactus"
                  className="py-1 px-3 text-lg text-white hover:text-sky-300 rounded-2xl hover:bg-slate-700 transition duration-300"
                >
                   Contact
                </Link>
        
      <Link to="/login" style={{ color: 'white', textDecoration: 'none', marginLeft: '10px', fontWeight: 'bold' }}>Log In</Link>
      
    </div>
  </nav>
);


const AboutUs = () => {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f6d3d4',
      padding: '40px 20px',
      fontFamily: 'sans-serif'
    }}>
      <Navbar />
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#fff', padding: '40px', borderRadius: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <ProfileLogo />
        
        <h1 style={{ textAlign: 'center', fontSize: '24px', color: '#e3292e', marginBottom: '10px' }}>
          About Amhara Media Corporation
        </h1>
        <p style={{ textAlign: 'center', fontSize: '14px', color: '#666', marginBottom: '30px' }}>
          Broadcasting quality entertainment and news to the public.
        </p>

        <div style={{ color: '#333', lineHeight: '1.6' }}>
          <p style={{ marginBottom: '15px' }}>
            Amhara Media Corporation (AMECO) is a prominent media organization dedicated to providing comprehensive and diverse content. Based in the Amhara region, AMECO offers news, entertainment, educational programs, and cultural broadcasts through television, radio, and extensive digital platforms.
          </p>
          <p style={{ marginBottom: '15px' }}>
            Our mission is to foster a well-informed society, promote rich cultural heritage, and serve as a reliable source of information for our vibrant community across networks like Facebook, YouTube, and TikTok.
          </p>
          <p>
            Welcome to the centralized hub for AMECO's digital advertisement and campaign tracking system. This platform is designed to effortlessly connect advertisers with top-tier engagement from our audience.
          </p>
          <div style={{ textAlign: 'center', marginTop: '25px' }}>
            <a href="https://www.youtube.com/channel/UCx8pCDzeiIQaKuVsj46G3Dg" target="_blank" rel="noreferrer" style={{ display: 'inline-block', backgroundColor: '#e3292e', color: '#fff', padding: '12px 24px', borderRadius: '8px', fontWeight: 'bold' }}>
              Subscribe on YouTube
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
