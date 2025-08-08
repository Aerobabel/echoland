// src/pages/Avatars.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserButton, useAuth } from '@clerk/clerk-react';
import AvatarCard from './AvatarCard';

export default function Avatars() {
  const { isSignedIn, isLoaded } = useAuth();
  const navigate = useNavigate();

  // Redirect to /auth if not signed in
  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      navigate('/AuthPage');
    }
  }, [isLoaded, isSignedIn, navigate]);

  if (!isLoaded || !isSignedIn) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        Loading…
      </div>
    );
  }

  const [avatars] = useState([
    { id: '1', name: 'Sarah', description: 'Friendly AI assistant with knowledge of space exploration', image: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?q=80&w=500', rating: 4.8, followers: "12.4K" },
    { id: '2', name: 'Orion', description: 'Expert in ancient mythology and storytelling', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=500', rating: 4.5, followers: "8.7K" },
    { id: '3', name: 'Nova', description: 'Science and technology enthusiast with a passion for innovation', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=500', rating: 4.9, followers: "15.2K" },
    { id: '4', name: 'Kai',  description: 'Multilingual conversationalist with a focus on cultural exchange', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=500', rating: 4.7, followers: "10.9K" }
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  // Filter avatars based on search term
  const filtered = avatars.filter(a =>
    a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // style objects
  const pageStyle = {
    minHeight: '100vh',
    backgroundColor: '#F9FAFB', // gray-50
    color: '#111827',           // gray-900
    padding: '32px 0'
  };
  const container = {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '24px 16px'
  };
  const header = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
    gap: '16px'
  };
  const createBtn = {
    backgroundColor: '#4F46E5', // indigo-600
    color: '#FFFFFF',
    padding: '8px 16px',
    borderRadius: '8px',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
  };
  const searchWrapper = { position: 'relative', width: '100%', maxWidth: '400px' };
  const searchInput = {
    width: '100%',
    padding: '8px 12px 8px 32px',
    border: '1px solid #D1D5DB',
    borderRadius: '8px',
    outline: 'none'
  };
  const searchIcon = {
    position: 'absolute',
    left: '8px',
    top: '50%',
    transform: 'translateY(-50%)',
    width: '20px',
    height: '20px',
    color: '#9CA3AF'
  };
  const titleStyle = { fontSize: '24px', fontWeight: '700', margin: 0 };
  const grid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '24px'
  };
  const noResults = {
    textAlign: 'center',
    padding: '48px 0',
    color: '#6B7280' // gray-500
  };

  return (
    <div style={pageStyle}>
      <div style={container}>
        <header style={header}>
          <Link to="/CreateAvatar" style={createBtn}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"
                 style={{ width: '20px', height: '20px', marginRight: '8px' }}>
              <path fillRule="evenodd" clipRule="evenodd"
                d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" />
            </svg>
            Create Avatar
          </Link>

          <div style={searchWrapper}>
            <input
              type="text"
              placeholder="Search avatars…"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              style={searchInput}
            />
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="currentColor"
                 style={searchIcon}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <div style={{ display: 'flex', alignItems:'center', gap:'16px' }}>
            <h1 style={titleStyle}>Avatar Chat</h1>
            <UserButton afterSignOutUrl="/" />
          </div>
        </header>

        {searchTerm && (
          <div style={{ marginBottom: '24px', textAlign: 'center', color: '#4B5563' }}>
            Found {filtered.length} avatar{filtered.length !== 1 ? 's' : ''} matching "{searchTerm}"
          </div>
        )}

        {filtered.length > 0 ? (
          <div style={grid}>
            {filtered.map(a => (
              <AvatarCard
                key={a.id}
                avatarImage={a.image}
                name={a.name}
                title={`Rating: ${a.rating}`}
                description={a.description}
                followers={a.followers}
                verified={a.rating > 4.5}
              />
            ))}
          </div>
        ) : (
          <div style={noResults}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                 style={{ width:'64px', height:'64px', marginBottom:'16px', color:'#9CA3AF' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 style={{ fontSize:'20px', fontWeight:'600', margin:'8px 0' }}>No avatars found</h3>
            <p>We couldn't find any avatars matching "{searchTerm}".</p>
            <button
              onClick={() => setSearchTerm('')}
              style={{
                marginTop:'16px',
                color:'#4F46E5',
                background:'none',
                border:'none',
                cursor:'pointer'
              }}
            >
              Clear search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
