"use client";

import React, { useState } from 'react';
import { sampleMembers } from '../../data/mockData';
import { CheckCircle, XCircle, Search, Users } from 'lucide-react';
import { Member } from '../../types';

export const AdminMembersPage: React.FC = () => {
  const [members, setMembers] = useState<Member[]>(sampleMembers);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleVerification = (id: string) => {
    setMembers(
      members.map((m) => {
        if (m.id === id) {
          return {
            ...m,
            paymentStatus: m.paymentStatus === 'Verified' ? 'Pending' : 'Verified',
          };
        }
        return m;
      })
    );
  };

  const filteredMembers = members.filter(
    (m) =>
      m.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.regNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-dark-green font-display">Manage TAPSA Members</h1>
          <p className="text-sm text-body-grey">Verify payment receipts and view registered MUHAS pharmacy students.</p>
        </div>

        <div className="relative w-full sm:w-85">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-body-grey" />
          <input
            type="text"
            placeholder="Search by name, reg number, email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-surface border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary shadow-xs"
          />
        </div>
      </div>

      <div className="bg-surface border border-outline rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-mint/60 border-b border-outline text-xs font-bold text-dark-green uppercase">
                <th className="p-4">Full Name</th>
                <th className="p-4">Reg Number</th>
                <th className="p-4">Year & Contact</th>
                <th className="p-4">Payment Status</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline text-sm font-body">
              {filteredMembers.map((m) => (
                <tr key={m.id} className="hover:bg-mint/20 transition-colors">
                  <td className="p-4 font-bold text-dark-green">{m.fullName}</td>
                  <td className="p-4 text-body-grey font-mono text-xs">{m.regNumber}</td>
                  <td className="p-4 text-body-grey">
                    <div>{m.yearOfStudy}</div>
                    <div className="text-xs">{m.phone}</div>
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 text-xs font-bold rounded-full ${
                        m.paymentStatus === 'Verified'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {m.paymentStatus}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => toggleVerification(m.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                        m.paymentStatus === 'Verified'
                          ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                          : 'bg-emerald-600 text-white hover:bg-emerald-700'
                      }`}
                    >
                      {m.paymentStatus === 'Verified' ? 'Mark Pending' : 'Verify Payment'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
