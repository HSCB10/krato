import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function Layout() {
  return (
    <div style={{ display: 'flex', background: '#0C0C0C', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: 240, flex: 1, padding: 32, fontFamily: 'system-ui' }}>
        <Outlet />
      </main>
    </div>
  );
}
