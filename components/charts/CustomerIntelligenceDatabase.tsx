'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface RegionSectionProps {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function RegionSection({ title, isOpen, onToggle, children }: RegionSectionProps) {
  return (
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 bg-white hover:bg-gray-50 rounded-lg transition-colors"
      >
        <span className="text-lg font-semibold text-black">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="pb-4 bg-white rounded-b-lg">
          {children}
        </div>
      )}
    </div>
  )
}

const REGIONS = [
  'North America',
  'Europe',
  'Asia Pacific',
  'Latin America',
  'Middle East & Africa',
] as const

export default function CustomerIntelligenceDatabase() {
  const [openRegion, setOpenRegion] = useState<number | null>(0)

  const toggleRegion = (index: number) => {
    setOpenRegion(openRegion === index ? null : index)
  }

  const sampleRows = Array.from({ length: 25 }, (_, i) => i + 1)

  const renderRegionTable = () => (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[11px]" style={{ minWidth: '1800px' }}>
        <thead>
          {/* Group Header Row */}
          <tr>
            {/* Sr. No. */}
            <th className="bg-[#FFC000] border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-nowrap" rowSpan={2}>
              Sr. No.
            </th>
            {/* Company Name */}
            <th className="bg-[#FFFFCC] border border-gray-400 px-2 py-2 text-center font-bold text-black whitespace-nowrap" rowSpan={2}>
              Company<br />Name
            </th>
            {/* Company Identification Details (remaining 4) */}
            <th colSpan={4} className="bg-[#FFFFCC] border border-gray-400 px-2 py-2 text-center font-bold text-black">
              Company Identification Details
            </th>
            {/* Business Type & Industry Alignment */}
            <th colSpan={2} className="bg-[#C6EFCE] border border-gray-400 px-2 py-2 text-center font-bold text-black">
              Business Type & Industry Alignment
            </th>
            {/* Product & Ingredient Interest */}
            <th colSpan={4} className="bg-[#F4B084] border border-gray-400 px-2 py-2 text-center font-bold text-black">
              Product & Ingredient Interest
            </th>
            {/* Procurement & Buying Behavior */}
            <th colSpan={3} className="bg-[#BDD7EE] border border-gray-400 px-2 py-2 text-center font-bold text-black">
              Procurement & Buying Behavior
            </th>
            {/* Required Certifications */}
            <th className="bg-[#D9E2F3] border border-gray-400 px-2 py-2 text-center font-bold text-black" rowSpan={2}>
              Required<br />Certifications<br />(GMP, ISO,<br />HACCP etc.)
            </th>
            {/* Key Decision Maker */}
            <th colSpan={3} className="bg-[#C6EFCE] border border-gray-400 px-2 py-2 text-center font-bold text-black">
              Key Decision Maker<br />(Procurement/QA/R&D)
            </th>
            {/* Qualification Notes */}
            <th className="bg-[#FFF2CC] border border-gray-400 px-2 py-2 text-center font-bold text-black" rowSpan={2}>
              Qualification<br />Notes<br />(Bioactive<br />Required /<br />Specs +<br />Pricing &<br />Compliance<br />Fit)
            </th>
          </tr>
          {/* Sub-Header Row */}
          <tr>
            {/* Company Identification Details sub-headers (4 remaining after Company Name) */}
            <th className="bg-[#FFFFCC] border border-gray-400 px-2 py-1 text-left font-normal text-black whitespace-nowrap">
              Headquarters
            </th>
            <th className="bg-[#FFFFCC] border border-gray-400 px-2 py-1 text-left font-normal text-black whitespace-nowrap">
              Established<br />Year
            </th>
            <th className="bg-[#FFFFCC] border border-gray-400 px-2 py-1 text-left font-normal text-black whitespace-nowrap">
              Website
            </th>
            <th className="bg-[#FFFFCC] border border-gray-400 px-2 py-1 text-left font-normal text-black whitespace-nowrap">
              Regions/<br />Countries<br />Operating
            </th>
            {/* Business Type sub-headers */}
            <th className="bg-[#C6EFCE] border border-gray-400 px-2 py-1 text-left font-normal text-black whitespace-nowrap">
              Primary Industry<br />(Nutraceuticals,<br />Dietary Supplements,<br />Herbal Medicine etc.)
            </th>
            <th className="bg-[#C6EFCE] border border-gray-400 px-2 py-1 text-left font-normal text-black whitespace-nowrap">
              Business Model<br />(Manufacturer,<br />Private Labeler,<br />Distributor / Trader,<br />Contract Manufacturer)
            </th>
            {/* Product & Ingredient Interest sub-headers */}
            <th className="bg-[#F4B084] border border-gray-400 px-2 py-1 text-left font-normal text-black whitespace-nowrap">
              Key End-Use<br />Applications<br />(Capsules/Tablets,<br />Powders, Beverages,<br />Cosmetics etc.)
            </th>
            <th className="bg-[#F4B084] border border-gray-400 px-2 py-1 text-left font-normal text-black whitespace-nowrap">
              Type of Herbal<br />Extracts Required<br />(Standardized Extracts,<br />Spray-Dried Extracts etc.)
            </th>
            <th className="bg-[#F4B084] border border-gray-400 px-2 py-1 text-left font-normal text-black whitespace-nowrap">
              Bioactive Focus<br />(Curcuminoids,<br />Polyphenols,<br />Flavonoids,<br />Saponins etc.)
            </th>
            <th className="bg-[#F4B084] border border-gray-400 px-2 py-1 text-left font-normal text-black whitespace-nowrap">
              Botanicals (e.g.,<br />Turmeric, Ashwagandha,<br />Moringa, Ginger,<br />Amla, Tulsi,<br />Boswellia etc.)
            </th>
            {/* Procurement & Buying Behavior sub-headers */}
            <th className="bg-[#BDD7EE] border border-gray-400 px-2 py-1 text-left font-normal text-black whitespace-nowrap">
              Annual Purchase<br />Volume (MT / Kg)
            </th>
            <th className="bg-[#BDD7EE] border border-gray-400 px-2 py-1 text-left font-normal text-black whitespace-nowrap">
              Price Sensitivity<br />(Low / Medium / High)
            </th>
            <th className="bg-[#BDD7EE] border border-gray-400 px-2 py-1 text-left font-normal text-black whitespace-nowrap">
              Current Supplier<br />Geography
            </th>
            {/* Key Decision Maker sub-headers */}
            <th className="bg-[#C6EFCE] border border-gray-400 px-2 py-1 text-left font-normal text-black whitespace-nowrap">
              Name &<br />Designation
            </th>
            <th className="bg-[#C6EFCE] border border-gray-400 px-2 py-1 text-left font-normal text-black whitespace-nowrap">
              Contact<br />Number
            </th>
            <th className="bg-[#C6EFCE] border border-gray-400 px-2 py-1 text-left font-normal text-black whitespace-nowrap">
              Email ID
            </th>
          </tr>
        </thead>
        <tbody>
          {sampleRows.map((num, index) => (
            <tr key={num} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-2 py-1.5 text-black text-center">{num}</td>
              <td className="border border-gray-300 px-2 py-1.5 text-black">Company {num}</td>
              <td className="border border-gray-300 px-2 py-1.5 text-black">XX</td>
              <td className="border border-gray-300 px-2 py-1.5 text-black">XX</td>
              <td className="border border-gray-300 px-2 py-1.5 text-black">XX</td>
              <td className="border border-gray-300 px-2 py-1.5 text-black">XX</td>
              <td className="border border-gray-300 px-2 py-1.5 text-black">XX</td>
              <td className="border border-gray-300 px-2 py-1.5 text-black">XX</td>
              <td className="border border-gray-300 px-2 py-1.5 text-black">XX</td>
              <td className="border border-gray-300 px-2 py-1.5 text-black">XX</td>
              <td className="border border-gray-300 px-2 py-1.5 text-black">XX</td>
              <td className="border border-gray-300 px-2 py-1.5 text-black">XX</td>
              <td className="border border-gray-300 px-2 py-1.5 text-black">XX</td>
              <td className="border border-gray-300 px-2 py-1.5 text-black">XX</td>
              <td className="border border-gray-300 px-2 py-1.5 text-black">XX</td>
              <td className="border border-gray-300 px-2 py-1.5 text-black">XX</td>
              <td className="border border-gray-300 px-2 py-1.5 text-black">XX</td>
              <td className="border border-gray-300 px-2 py-1.5 text-black">XX</td>
              <td className="border border-gray-300 px-2 py-1.5 text-black">XX</td>
              <td className="border border-gray-300 px-2 py-1.5 text-black">XX</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-6">Customer Intelligence Database</h2>

      {REGIONS.map((region, index) => (
        <RegionSection
          key={region}
          title={`${region} Herbal Extract Market – Customer Intelligence`}
          isOpen={openRegion === index}
          onToggle={() => toggleRegion(index)}
        >
          {renderRegionTable()}
        </RegionSection>
      ))}
    </div>
  )
}
