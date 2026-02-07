'use client';

import { useState } from 'react';

export default function CheckInPage() {
  const [code, setCode] = useState('');
  const [result, setResult] = useState<'success' | 'error' | null>(null);
  const [memberName, setMemberName] = useState('');

  const handleCheckIn = () => {
    // Demo: any 4-digit code works
    if (code.length >= 4) {
      setResult('success');
      setMemberName('Jan de Vries');
      setTimeout(() => {
        setResult(null);
        setCode('');
        setMemberName('');
      }, 3000);
    } else {
      setResult('error');
      setTimeout(() => setResult(null), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
        <div className="text-6xl mb-4">🏅</div>
        <h1 className="text-2xl font-bold mb-2">ClubLeden Check-in</h1>
        <p className="text-gray-500 mb-8">Scan je QR code of voer je lidnummer in</p>

        {result === 'success' ? (
          <div className="py-12">
            <div className="text-8xl mb-4">✅</div>
            <div className="text-2xl font-bold text-green-600">Welkom, {memberName}!</div>
            <div className="text-gray-500 mt-2">Fijne training!</div>
          </div>
        ) : result === 'error' ? (
          <div className="py-12">
            <div className="text-8xl mb-4">❌</div>
            <div className="text-xl font-bold text-red-600">Lidnummer niet gevonden</div>
            <div className="text-gray-500 mt-2">Probeer opnieuw of vraag de trainer</div>
          </div>
        ) : (
          <>
            {/* QR Scanner Placeholder */}
            <div className="bg-gray-100 rounded-xl p-8 mb-6">
              <div className="text-4xl mb-2">📷</div>
              <div className="text-gray-500">QR scanner</div>
              <div className="text-sm text-gray-400 mt-2">
                (In productie: camera voor QR scan)
              </div>
            </div>

            <div className="text-gray-400 text-sm mb-4">- of -</div>

            {/* Manual Entry */}
            <div className="space-y-4">
              <input
                type="text"
                value={code}
                onChange={e => setCode(e.target.value)}
                placeholder="Voer lidnummer in"
                className="w-full px-6 py-4 text-2xl text-center border-2 rounded-xl focus:border-indigo-500 focus:outline-none"
                maxLength={6}
              />
              <button
                onClick={handleCheckIn}
                disabled={code.length < 4}
                className="w-full py-4 bg-indigo-600 text-white rounded-xl font-semibold text-lg disabled:opacity-50"
              >
                Check In
              </button>
            </div>

            {/* Recent Check-ins */}
            <div className="mt-8 pt-6 border-t">
              <div className="text-sm text-gray-500 mb-3">Recente check-ins</div>
              <div className="space-y-2">
                {['Maria J.', 'Peter B.', 'Sophie vD.'].map((name, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span>{name}</span>
                    <span className="text-gray-400">{5 + i * 3} min geleden</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
