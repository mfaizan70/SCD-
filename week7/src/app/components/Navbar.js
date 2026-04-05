import Link from 'next/link';

export default function Navbar() {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 40px',
      backgroundColor: '#ffffff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <h2 style={{ margin: 0, color: '#66bb6a' }}>RecipeFood</h2>
      
      <div style={{ display: 'flex', gap: '20px' }}>
        <Link href="/" style={{ textDecoration: 'none', color: '#333', fontWeight: '500' }}>
          Home
        </Link>
        <Link href="#" style={{ textDecoration: 'none', color: '#333', fontWeight: '500' }}>
          Categories
        </Link>
      </div>
    </nav>
  );
}