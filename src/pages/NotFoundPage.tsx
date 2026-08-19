import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-navy-900 flex flex-col items-center justify-center text-center px-4">
      <div className="bg-white rounded-lg px-4 py-2 inline-block mb-8">
        <img src={logo} alt="Infinity Unified Services" className="h-12 w-auto" />
      </div>
      <p className="text-gold-500 text-sm font-semibold tracking-widest uppercase mb-3">404 — Page Not Found</p>
      <h1 className="font-heading text-4xl font-bold text-white mb-4">This page doesn't exist.</h1>
      <p className="text-white/50 text-sm mb-8 max-w-sm">The page you are looking for may have been moved or doesn't exist.</p>
      <Link
        to="/"
        className="bg-gold-500 text-navy-900 px-7 py-3.5 font-semibold rounded hover:bg-gold-400 transition-colors text-sm"
      >
        Return Home
      </Link>
    </div>
  );
}
