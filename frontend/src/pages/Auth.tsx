import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { BookOpen, User, Mail, Lock, LogIn, UserPlus, AlertCircle } from 'lucide-react';

export const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [username, setUsername] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const { login, register, error, clearError } = useAuth();

  const handleTabChange = (showLogin: boolean) => {
    setIsLogin(showLogin);
    setUsername('');
    setEmail('');
    setPassword('');
    setLocalError(null);
    clearError();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password || (!isLogin && !email)) {
      setLocalError('Please fill out all fields');
      return;
    }

    setSubmitting(true);
    setLocalError(null);
    try {
      if (isLogin) {
        await login({ username, password });
      } else {
        await register({ username, email, password });
      }
    } catch (err: any) {
      setLocalError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      background: 'radial-gradient(circle at 10% 20%, hsl(var(--color-primary) / 0.08) 0%, transparent 40%), radial-gradient(circle at 90% 80%, hsl(var(--color-secondary) / 0.08) 0%, transparent 45%)'
    }}>
      <div 
        className="glass-panel-heavy animate-scale-in"
        style={{
          width: '100%',
          maxWidth: '440px',
          padding: '40px',
          position: 'relative',
          border: '1px solid hsl(var(--border-color))'
        }}
      >
        {/* App Logo branding inside auth */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '32px'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, hsl(var(--color-primary)), hsl(var(--color-secondary)))',
            width: '54px',
            height: '54px',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            boxShadow: 'var(--shadow-glow)'
          }}>
            <BookOpen size={28} />
          </div>
          <h1 style={{
            fontSize: '28px',
            fontWeight: 800,
            letterSpacing: '-1px'
          }} className="text-gradient">
            PageBound
          </h1>
          <p style={{
            fontSize: '14px',
            color: 'hsl(var(--text-secondary))',
            textAlign: 'center',
            fontWeight: 500
          }}>
            Track your reading progress & discover books
          </p>
        </div>

        {/* Tab Selection */}
        <div style={{
          display: 'flex',
          background: 'hsl(var(--bg-base))',
          padding: '4px',
          borderRadius: 'var(--radius-md)',
          marginBottom: '28px',
          border: '1px solid hsl(var(--border-color) / 0.5)'
        }}>
          <button
            onClick={() => handleTabChange(true)}
            style={{
              flexGrow: 1,
              padding: '10px',
              border: 'none',
              background: isLogin ? 'hsl(var(--bg-surface))' : 'transparent',
              color: isLogin ? 'white' : 'hsl(var(--text-secondary))',
              fontWeight: 600,
              fontSize: '14px',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)'
            }}
          >
            Login
          </button>
          <button
            onClick={() => handleTabChange(false)}
            style={{
              flexGrow: 1,
              padding: '10px',
              border: 'none',
              background: !isLogin ? 'hsl(var(--bg-surface))' : 'transparent',
              color: !isLogin ? 'white' : 'hsl(var(--text-secondary))',
              fontWeight: 600,
              fontSize: '14px',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)'
            }}
          >
            Register
          </button>
        </div>

        {/* Display Errors */}
        {(localError || error) && (
          <div style={{
            background: 'hsl(var(--color-danger) / 0.1)',
            border: '1px solid hsl(var(--color-danger) / 0.3)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 16px',
            color: 'hsl(0 85% 75%)',
            fontSize: '14px',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '8px'
          }}>
            <AlertCircle size={16} style={{ marginTop: '2px', flexShrink: 0 }} />
            <span>{localError || error}</span>
          </div>
        )}

        {/* Auth form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', color: 'hsl(var(--text-secondary))', marginBottom: '6px', fontWeight: 600 }}>
              Username
            </label>
            <div style={{ position: 'relative' }}>
              <User size={16} style={{ position: 'absolute', left: '16px', top: '15px', color: 'hsl(var(--text-muted))' }} />
              <input
                type="text"
                placeholder="johndoe"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="input-field"
                style={{ paddingLeft: '44px' }}
                disabled={submitting}
              />
            </div>
          </div>

          {!isLogin && (
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: 'hsl(var(--text-secondary))', marginBottom: '6px', fontWeight: 600 }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: '16px', top: '15px', color: 'hsl(var(--text-muted))' }} />
                <input
                  type="email"
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field"
                  style={{ paddingLeft: '44px' }}
                  disabled={submitting}
                />
              </div>
            </div>
          )}

          <div>
            <label style={{ display: 'block', fontSize: '13px', color: 'hsl(var(--text-secondary))', marginBottom: '6px', fontWeight: 600 }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: '16px', top: '15px', color: 'hsl(var(--text-muted))' }} />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                style={{ paddingLeft: '44px' }}
                disabled={submitting}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', height: '48px', marginTop: '10px' }}
            disabled={submitting}
          >
            {submitting ? (
              <div className="spinner" style={{ width: '18px', height: '18px', borderWidth: '2px' }} />
            ) : isLogin ? (
              <>
                <LogIn size={18} />
                <span>Log In</span>
              </>
            ) : (
              <>
                <UserPlus size={18} />
                <span>Create Account</span>
              </>
            )}
          </button>
        </form>

        {/* Demo Login Prompt */}
        {isLogin && (
          <div style={{
            marginTop: '24px',
            textAlign: 'center',
            fontSize: '13px',
            color: 'hsl(var(--text-muted))',
            borderTop: '1px solid hsl(var(--border-color) / 0.5)',
            paddingTop: '16px'
          }}>
            <span>Testing account? Use username <strong>user</strong> and password <strong>password</strong>.</span>
          </div>
        )}
      </div>
    </div>
  );
};
