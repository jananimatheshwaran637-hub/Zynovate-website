import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFoundPage() {
  // Unknown URLs must never be indexed.
  usePageMeta({ title: 'Page not found | Zynovate Technologies', robots: 'noindex, nofollow' });

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-b from-white via-zyn-mist to-white">
      <div className="max-w-md text-center space-y-5">
        <img src="/assets/logo-96.png" alt="Zynovate Technologies" width="64" height="64" className="w-16 h-16 mx-auto rounded-2xl shadow-card" />
        <p className="font-display font-bold text-6xl zyn-gradient-text">404</p>
        <h1 className="font-display font-bold text-2xl text-zyn-ink">This page could not be found</h1>
        <p className="text-zyn-body">The link may be broken or the page may have moved. Head back to the homepage to explore our courses and services.</p>
        <Link to="/" className="zyn-btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to Homepage
        </Link>
      </div>
    </main>
  );
}
