import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children }) {
  return (
    <div className="layout">
      <Navbar />
      <main className="container main-content">{children}</main>
      <Footer />
    </div>
  );
}
