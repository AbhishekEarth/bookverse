import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Search, Heart, LogOut, User } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <nav className="glass-panel" style={{
      position: 'sticky',
      top: '20px',
      zIndex: 100,
      margin: '20px auto 40px auto',
      width: '95%',
      maxWidth: '1200px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px 28px',
      borderRadius: 'var(--radius-md)',
      border: '1px solid hsl(var(--border-color) / 0.5)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          background: 'linear-gradient(135deg, hsl(var(--color-primary)), hsl(var(--color-secondary)))',
          width: '36px',
          height: '36px',
          borderRadius: 'var(--radius-sm)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          boxShadow: 'var(--shadow-glow)'
        }}>
          <BookOpen size={20} />
        </div>
        <span style={{
          fontWeight: 800,
          fontSize: '20px',
          letterSpacing: '-0.5px'
        }} className="text-gradient">
          PageBound
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: isActive ? 'white' : 'hsl(var(--text-secondary))',
            backgroundColor: isActive ? 'hsl(var(--color-primary) / 0.15)' : 'transparent',
            border: isActive ? '1px solid hsl(var(--color-primary) / 0.3)' : '1px solid transparent',
            padding: '8px 16px',
            borderRadius: 'var(--radius-md)',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: 600,
            transition: 'var(--transition-smooth)'
          })}
        >
          <BookOpen size={16} />
          Dashboard
        </NavLink>

        <NavLink
          to="/search"
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: isActive ? 'white' : 'hsl(var(--text-secondary))',
            backgroundColor: isActive ? 'hsl(var(--color-primary) / 0.15)' : 'transparent',
            border: isActive ? '1px solid hsl(var(--color-primary) / 0.3)' : '1px solid transparent',
            padding: '8px 16px',
            borderRadius: 'var(--radius-md)',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: 600,
            transition: 'var(--transition-smooth)'
          })}
        >
          <Search size={16} />
          Find Books
        </NavLink>

        <NavLink
          to="/favorites"
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: isActive ? 'white' : 'hsl(var(--text-secondary))',
            backgroundColor: isActive ? 'hsl(var(--color-primary) / 0.15)' : 'transparent',
            border: isActive ? '1px solid hsl(var(--color-primary) / 0.3)' : '1px solid transparent',
            padding: '8px 16px',
            borderRadius: 'var(--radius-md)',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: 600,
            transition: 'var(--transition-smooth)'
          })}
        >
          <Heart size={16} />
          Favorites
        </NavLink>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: 'hsl(var(--bg-surface-hover))',
          padding: '6px 12px',
          borderRadius: 'var(--radius-md)',
          fontSize: '14px',
          fontWeight: 500,
          border: '1px solid hsl(var(--border-color) / 0.4)'
        }}>
          <User size={14} style={{ color: 'hsl(var(--color-accent))' }} />
          <span>{user.username}</span>
        </div>

        <button
          onClick={logout}
          className="btn-icon"
          title="Sign Out"
        >
          <LogOut size={18} />
        </button>
      </div>
    </nav>
  );
};
