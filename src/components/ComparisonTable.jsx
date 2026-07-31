import React from 'react';
import { COMPARISON_TABLE } from '../data/mockData';
import { CheckCircle2, Sparkles } from 'lucide-react';

export default function ComparisonTable() {
  return (
    <section className="py-20 bg-white border-b border-[#ECECEC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A96A] block mb-2">
            SIDE-BY-SIDE FEATURE COMPARISON
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1B1B1B]">
            Printed Card vs PDF Invite vs WedWebStudio
          </h2>
          <p className="mt-3 text-base text-[#666666] font-light">
            See why modern couples choose WedWebStudio interactive digital suites over legacy options.
          </p>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto rounded-3xl border border-[#ECECEC] shadow-luxury">
          <table className="w-full text-left border-collapse bg-white">
            <thead>
              <tr className="bg-[#FAF8F5] border-b border-[#ECECEC]">
                <th className="py-5 px-6 font-heading text-lg font-bold text-[#1B1B1B] w-1/3">
                  Invitation Features
                </th>
                <th className="py-5 px-6 font-sans text-xs font-semibold uppercase tracking-wider text-gray-500 w-1/5">
                  Printed Paper Card
                </th>
                <th className="py-5 px-6 font-sans text-xs font-semibold uppercase tracking-wider text-gray-500 w-1/5">
                  Static PDF File
                </th>
                <th className="py-5 px-6 font-sans text-xs font-bold uppercase tracking-wider text-[#C8A96A] bg-[#1B1B1B] text-center w-1/4 rounded-t-2xl">
                  WedWebStudio Website
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECECEC] text-xs sm:text-sm">
              {COMPARISON_TABLE.map((row, index) => (
                <tr key={index} className="hover:bg-[#FAF8F5]/50 transition-colors">
                  <td className="py-4 px-6 font-medium text-[#1B1B1B]">
                    {row.feature}
                  </td>
                  <td className="py-4 px-6 text-gray-600 font-light">
                    {row.paper}
                  </td>
                  <td className="py-4 px-6 text-gray-600 font-light">
                    {row.pdf}
                  </td>
                  <td className="py-4 px-6 text-center font-bold text-[#1B1B1B] bg-[#1B1B1B]/5 border-x border-[#C8A96A]/20">
                    <span className="inline-flex items-center gap-1.5 text-[#1B1B1B]">
                      <Sparkles className="w-4 h-4 text-[#C8A96A]" />
                      {row.web}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
