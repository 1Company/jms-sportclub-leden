'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white">
        <div className="max-w-6xl mx-auto px-4 py-20 text-center">
          <h1 className="text-5xl font-bold mb-6">🏅 ClubLeden</h1>
          <p className="text-xl mb-8 text-indigo-100">
            Ledenadministratie voor sportclubs.
            <br />Simpel. Modern. Betaalbaar.
          </p>
          <div className="flex gap-4 justify-center">
            <Link 
              href="/admin"
              className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50"
            >
              Demo Dashboard
            </Link>
            <Link 
              href="/checkin"
              className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10"
            >
              QR Check-in
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Weg met de Excel</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-xl font-semibold mb-2">Leden Beheren</h3>
            <p className="text-gray-600">
              Alle leden op één plek. Contactgegevens, lidmaatschap, notities.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-2">Contributie</h3>
            <p className="text-gray-600">
              Wie heeft betaald? Wie is achterstallig? Direct inzicht.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-semibold mb-2">QR Check-in</h3>
            <p className="text-gray-600">
              Leden scannen QR bij binnenkomst. Automatisch aanwezigheid bijhouden.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">Statistieken</h3>
            <p className="text-gray-600">
              Wie komt het vaakst? Welke trainingen populair? Data voor je bestuur.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">📧</div>
            <h3 className="text-xl font-semibold mb-2">Communicatie</h3>
            <p className="text-gray-600">
              Email alle leden, of filter op groep. Nieuwsbrief versturen.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">🏷️</div>
            <h3 className="text-xl font-semibold mb-2">Groepen</h3>
            <p className="text-gray-600">
              Jeugd, senioren, competitie. Organiseer leden in groepen.
            </p>
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Betaalbaar voor Elke Club</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border">
              <h3 className="text-xl font-semibold mb-2">Klein</h3>
              <div className="text-sm text-gray-500 mb-2">Tot 100 leden</div>
              <div className="text-4xl font-bold text-indigo-600 mb-4">€15<span className="text-lg text-gray-500">/mnd</span></div>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Onbeperkt beheerders</li>
                <li>✓ QR check-in</li>
                <li>✓ Contributie bijhouden</li>
                <li>✓ Email naar leden</li>
              </ul>
            </div>
            <div className="bg-indigo-600 text-white p-8 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold mb-2">Groot</h3>
              <div className="text-sm text-indigo-200 mb-2">Tot 300 leden</div>
              <div className="text-4xl font-bold mb-4">€29<span className="text-lg text-indigo-200">/mnd</span></div>
              <ul className="space-y-2 text-indigo-100">
                <li>✓ Alles van Klein</li>
                <li>✓ Groepen & teams</li>
                <li>✓ Geavanceerde stats</li>
                <li>✓ Export naar CSV</li>
                <li>✓ Meerdere locaties</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-gray-800 text-gray-400 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p>© 2026 ClubLeden - Een JMS Product</p>
        </div>
      </footer>
    </main>
  );
}
