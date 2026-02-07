'use client';

import { useState } from 'react';

interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  group: string;
  joinDate: string;
  contributionPaid: boolean;
  lastCheckIn: string | null;
  checkInCount: number;
}

const DEMO_MEMBERS: Member[] = [
  { id: '1', name: 'Jan de Vries', email: 'jan@email.nl', phone: '06-12345678', group: 'Senioren', joinDate: '2024-01-15', contributionPaid: true, lastCheckIn: '2026-02-07', checkInCount: 45 },
  { id: '2', name: 'Maria Jansen', email: 'maria@email.nl', phone: '06-23456789', group: 'Senioren', joinDate: '2023-09-01', contributionPaid: true, lastCheckIn: '2026-02-06', checkInCount: 62 },
  { id: '3', name: 'Peter Bakker', email: 'peter@email.nl', phone: '06-34567890', group: 'Competitie', joinDate: '2022-03-10', contributionPaid: false, lastCheckIn: '2026-02-05', checkInCount: 89 },
  { id: '4', name: 'Sophie van Dijk', email: 'sophie@email.nl', phone: '06-45678901', group: 'Jeugd', joinDate: '2025-01-01', contributionPaid: true, lastCheckIn: null, checkInCount: 12 },
  { id: '5', name: 'Tom Smit', email: 'tom@email.nl', phone: '06-56789012', group: 'Senioren', joinDate: '2024-06-15', contributionPaid: false, lastCheckIn: '2026-01-30', checkInCount: 28 },
];

const GROUPS = ['Alle', 'Senioren', 'Competitie', 'Jeugd', 'Recreant'];

export default function AdminPage() {
  const [members] = useState<Member[]>(DEMO_MEMBERS);
  const [selectedGroup, setSelectedGroup] = useState('Alle');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const filtered = members.filter(m => {
    const matchesGroup = selectedGroup === 'Alle' || m.group === selectedGroup;
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         m.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGroup && matchesSearch;
  });

  const unpaidCount = members.filter(m => !m.contributionPaid).length;
  const thisWeekCheckIns = members.filter(m => m.lastCheckIn && m.lastCheckIn >= '2026-02-01').length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-indigo-600">🏅 ClubLeden</h1>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium"
          >
            + Nieuw Lid
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 border">
            <div className="text-2xl font-bold text-indigo-600">{members.length}</div>
            <div className="text-sm text-gray-500">Totaal leden</div>
          </div>
          <div className="bg-white rounded-lg p-4 border">
            <div className="text-2xl font-bold text-green-600">{members.length - unpaidCount}</div>
            <div className="text-sm text-gray-500">Contributie betaald</div>
          </div>
          <div className="bg-white rounded-lg p-4 border">
            <div className="text-2xl font-bold text-red-500">{unpaidCount}</div>
            <div className="text-sm text-gray-500">Achterstallig</div>
          </div>
          <div className="bg-white rounded-lg p-4 border">
            <div className="text-2xl font-bold text-blue-600">{thisWeekCheckIns}</div>
            <div className="text-sm text-gray-500">Check-ins deze week</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg border p-4 mb-6">
          <div className="flex flex-wrap gap-4 items-center">
            <input
              type="text"
              placeholder="Zoek op naam of email..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="flex-1 min-w-[200px] px-4 py-2 border rounded-lg"
            />
            <div className="flex gap-2">
              {GROUPS.map(group => (
                <button
                  key={group}
                  onClick={() => setSelectedGroup(group)}
                  className={`px-4 py-2 rounded-full text-sm font-medium ${
                    selectedGroup === group
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {group}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Members Table */}
        <div className="bg-white rounded-lg border overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Naam</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Groep</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Contributie</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Laatste check-in</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Totaal</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-gray-500">Acties</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map(member => (
                <tr key={member.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="font-medium">{member.name}</div>
                    <div className="text-sm text-gray-500">{member.email}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm">
                      {member.group}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {member.contributionPaid ? (
                      <span className="text-green-600 font-medium">✓ Betaald</span>
                    ) : (
                      <span className="text-red-600 font-medium">✕ Achterstallig</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-gray-500">
                    {member.lastCheckIn || 'Nog nooit'}
                  </td>
                  <td className="px-4 py-3 font-medium">{member.checkInCount}×</td>
                  <td className="px-4 py-3 text-right">
                    <button className="text-indigo-600 hover:underline text-sm">Bekijk</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            Geen leden gevonden
          </div>
        )}
      </div>

      {/* Add Member Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <h2 className="text-xl font-bold mb-4">Nieuw Lid Toevoegen</h2>
            <div className="space-y-4">
              <input type="text" placeholder="Naam" className="w-full px-4 py-2 border rounded-lg" />
              <input type="email" placeholder="Email" className="w-full px-4 py-2 border rounded-lg" />
              <input type="tel" placeholder="Telefoon" className="w-full px-4 py-2 border rounded-lg" />
              <select className="w-full px-4 py-2 border rounded-lg">
                <option>Selecteer groep</option>
                {GROUPS.filter(g => g !== 'Alle').map(g => <option key={g}>{g}</option>)}
              </select>
            </div>
            <div className="flex gap-2 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 py-2 border rounded-lg"
              >
                Annuleren
              </button>
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 py-2 bg-indigo-600 text-white rounded-lg"
              >
                Toevoegen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
