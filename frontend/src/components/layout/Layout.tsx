import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function Layout() {
  return (
    <div style={{
      display: 'flex',
      background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
      minHeight: '100vh',
      position: 'relative',
    }}>
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
      }}>
        <div style={{ position: 'absolute', width: 400, height: 400, background: 'rgba(120,80,255,0.25)', borderRadius: '50%', top: -100, left: -100, filter: 'blur(80px)' }} />
        <div style={{ position: 'absolute', width: 300, height: 300, background: 'rgba(0,180,255,0.15)', borderRadius: '50%', bottom: -80, right: -80, filter: 'blur(70px)' }} />
        <div style={{ position: 'absolute', width: 250, height: 250, background: 'rgba(255,80,180,0.1)', borderRadius: '50%', top: '50%', right: '20%', filter: 'blur(60px)' }} />
      </div>
      <Sidebar />
      <main style={{
        marginLeft: 240, flex: 1, padding: 32,
        fontFamily: 'system-ui', position: 'relative', zIndex: 1,
      }}>
        <Outlet />
      </main>
    </div>
  );
}