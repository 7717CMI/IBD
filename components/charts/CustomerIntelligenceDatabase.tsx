'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface SectionProps {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function CollapsibleSection({ title, isOpen, onToggle, children }: SectionProps) {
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

const headerBg = 'bg-[#1B3A5C]'
const headerText = 'text-white'
const cellBorder = 'border border-gray-300'

function getPriorityColor(priority: string): string {
  switch (priority) {
    case 'P1': return 'bg-red-100 text-red-800'
    case 'P2': return 'bg-yellow-100 text-yellow-800'
    case 'P3': return 'bg-green-100 text-green-800'
    default: return ''
  }
}

function getFitScoreColor(score: string): string {
  const num = parseInt(score)
  if (isNaN(num)) return ''
  if (num >= 80) return 'bg-green-100 text-green-800'
  if (num >= 65) return 'bg-yellow-100 text-yellow-800'
  if (num >= 50) return 'bg-orange-100 text-orange-800'
  return 'bg-red-100 text-red-800'
}

// ─── END USER DATA ───

interface EndUserRow {
  segment: string
  companyName: string
  companyType: string
  hqCityState: string
  coverage: string
  primaryApplications: string
  buyingRole: string
  whyAFit: string
  estimatedVolumeFit: string
  prepaymentFit: string
  leadTimeTolerance: string
  typicalProcurementRoute: string
  competitiveBrandExposure: string
  opennessToNewBrand: string
  decisionMakerCommercial: string
  decisionMakerTechnical: string
  contactDetails: string
  engagementStatus: string
  suggestedPitchAngle: string
  nextAction: string
  priority: string
  fitScore: string
  notesRisks: string
  siteType: string
  waterSource: string
  treatmentObjective: string
  plantCapacityBand: string
  membraneConsumptionSignal: string
  currentPainPoints: string
}

const endUserSampleData: EndUserRow[] = [
  {
    segment: 'End-User', companyName: 'Sample Industrial Plant A', companyType: 'Textile Manufacturer',
    hqCityState: 'Surat, GJ', coverage: 'Gujarat', primaryApplications: 'Industrial Reuse',
    buyingRole: 'Buyer', whyAFit: 'High reuse need; matches textile effluent case',
    estimatedVolumeFit: 'Optimal', prepaymentFit: 'M', leadTimeTolerance: 'Air/Both',
    typicalProcurementRoute: 'Direct', competitiveBrandExposure: 'Incumbent membranes',
    opennessToNewBrand: 'M', decisionMakerCommercial: '—', decisionMakerTechnical: '—',
    contactDetails: '—', engagementStatus: 'New', suggestedPitchAngle: 'Textile reuse story + cost',
    nextAction: 'Qualify utility head + pilot', priority: 'P1', fitScore: '84',
    notesRisks: 'Check decision chain', siteType: 'Plant', waterSource: 'Industrial Effluent',
    treatmentObjective: 'Reuse', plantCapacityBand: 'Mid', membraneConsumptionSignal: 'Replacement + Expansion',
    currentPainPoints: 'Cost + fouling',
  },
  {
    segment: 'End-User', companyName: 'Sample Utility B', companyType: 'Municipal Utility',
    hqCityState: 'Chennai, TN', coverage: 'Tamil Nadu', primaryApplications: 'Desal, Municipal Reuse',
    buyingRole: 'Influencer', whyAFit: 'Coastal demand; large tenders',
    estimatedVolumeFit: 'Project', prepaymentFit: 'L', leadTimeTolerance: 'Sea',
    typicalProcurementRoute: 'Via EPC', competitiveBrandExposure: 'Brand-led specs',
    opennessToNewBrand: 'L', decisionMakerCommercial: '—', decisionMakerTechnical: '—',
    contactDetails: '—', engagementStatus: 'New', suggestedPitchAngle: 'Long-cycle spec-in approach',
    nextAction: 'Map projects + EPCs', priority: 'P3', fitScore: '50',
    notesRisks: 'Prepayment unlikely', siteType: 'Utility', waterSource: 'Sea',
    treatmentObjective: 'Desal', plantCapacityBand: 'Large', membraneConsumptionSignal: 'New',
    currentPainPoints: 'Tender barriers',
  },
  {
    segment: 'End-User', companyName: 'Sample Power Plant C', companyType: 'Power Utility',
    hqCityState: 'Gujarat', coverage: 'Gujarat', primaryApplications: 'Industrial Reuse',
    buyingRole: 'Buyer', whyAFit: 'High water volumes; repeat demand',
    estimatedVolumeFit: 'Optimal', prepaymentFit: 'M', leadTimeTolerance: 'Sea',
    typicalProcurementRoute: 'Via EPC', competitiveBrandExposure: 'Mixed',
    opennessToNewBrand: 'M', decisionMakerCommercial: '—', decisionMakerTechnical: '—',
    contactDetails: '—', engagementStatus: 'New', suggestedPitchAngle: 'Reliability + supply assurance',
    nextAction: 'Intro + water parameters', priority: 'P2', fitScore: '72',
    notesRisks: 'Need tech validation', siteType: 'Plant', waterSource: 'Brackish/Surface',
    treatmentObjective: 'Reuse/Boiler', plantCapacityBand: 'Large', membraneConsumptionSignal: 'Replacement',
    currentPainPoints: 'Performance',
  },
  {
    segment: 'End-User', companyName: 'Sample Refinery D', companyType: 'Oil & Gas',
    hqCityState: 'Mumbai, MH', coverage: 'Maharashtra', primaryApplications: 'Industrial Reuse',
    buyingRole: 'Buyer', whyAFit: 'Utility procurement; replacement cycle',
    estimatedVolumeFit: 'Optimal', prepaymentFit: 'M', leadTimeTolerance: 'Both',
    typicalProcurementRoute: 'Direct', competitiveBrandExposure: 'Mixed',
    opennessToNewBrand: 'M', decisionMakerCommercial: '—', decisionMakerTechnical: '—',
    contactDetails: '—', engagementStatus: 'New', suggestedPitchAngle: 'Total cost + lead time',
    nextAction: 'Qualify vendor approval route', priority: 'P2', fitScore: '68',
    notesRisks: 'Approval heavy', siteType: 'Plant', waterSource: 'Mixed',
    treatmentObjective: 'Reuse', plantCapacityBand: 'Large', membraneConsumptionSignal: 'Replacement',
    currentPainPoints: 'Vendor approval',
  },
  {
    segment: 'End-User', companyName: 'Sample Industrial Cluster E', companyType: 'Industrial Estate (Multiple SMEs)',
    hqCityState: 'Vapi, GJ', coverage: 'Gujarat', primaryApplications: 'Industrial Reuse',
    buyingRole: 'Influencer', whyAFit: 'Cluster CETP potential; aggregated demand',
    estimatedVolumeFit: 'Project', prepaymentFit: 'M', leadTimeTolerance: 'Sea',
    typicalProcurementRoute: 'Via EPC', competitiveBrandExposure: 'Mixed',
    opennessToNewBrand: 'M', decisionMakerCommercial: '—', decisionMakerTechnical: '—',
    contactDetails: '—', engagementStatus: 'New', suggestedPitchAngle: 'Cluster pilot + EPC partner',
    nextAction: 'Identify CETP operator', priority: 'P2', fitScore: '66',
    notesRisks: 'Multi-stakeholder', siteType: 'Cluster/CETP', waterSource: 'Industrial Effluent',
    treatmentObjective: 'Reuse/Discharge', plantCapacityBand: 'Mid', membraneConsumptionSignal: 'New',
    currentPainPoints: 'Stakeholder mapping',
  },
]

const endUserPlaceholder: EndUserRow = {
  segment: 'xx', companyName: 'xx', companyType: 'xx', hqCityState: 'xx', coverage: 'xx',
  primaryApplications: 'xx', buyingRole: 'xx', whyAFit: 'xx', estimatedVolumeFit: 'xx',
  prepaymentFit: 'xx', leadTimeTolerance: 'xx', typicalProcurementRoute: 'xx',
  competitiveBrandExposure: 'xx', opennessToNewBrand: 'xx', decisionMakerCommercial: 'xx',
  decisionMakerTechnical: 'xx', contactDetails: 'xx', engagementStatus: 'xx',
  suggestedPitchAngle: 'xx', nextAction: 'xx', priority: 'xx', fitScore: 'xx',
  notesRisks: 'xx', siteType: 'xx', waterSource: 'xx', treatmentObjective: 'xx',
  plantCapacityBand: 'xx', membraneConsumptionSignal: 'xx', currentPainPoints: 'Stakeholder mapping',
}

const allEndUserRows: EndUserRow[] = [
  ...endUserSampleData,
  ...Array.from({ length: 10 }, () => ({ ...endUserPlaceholder })),
]

// ─── CHANNEL PARTNER DATA ───

interface ChannelPartnerRow {
  segment: string
  companyName: string
  companyType: string
  hqCityState: string
  coverage: string
  primaryApplications: string
  buyingRole: string
  whyAFit: string
  estimatedVolumeFit: string
  prepaymentFit: string
  leadTimeTolerance: string
  typicalProcurementRoute: string
  competitiveBrandExposure: string
  opennessToNewBrand: string
  decisionMakerCommercial: string
  decisionMakerTechnical: string
  contactDetails: string
  engagementStatus: string
  suggestedPitchAngle: string
  nextAction: string
  priority: string
  fitScore: string
  notesRisks: string
  importCapability: string
  warehousingAbility: string
  serviceCapability: string
  portfolioAdjacentProducts: string
  channelModelFit: string
  marginExpectation: string
}

const channelSampleData: ChannelPartnerRow[] = [
  {
    segment: 'Channel', companyName: 'Sample Partner A', companyType: 'Importer-Distributor',
    hqCityState: 'Mumbai, MH', coverage: 'West India',
    primaryApplications: 'Industrial Reuse; Municipal Reuse', buyingRole: 'Buyer + Influencer',
    whyAFit: 'Handles imports; sells RO consumables; service tie-ups',
    estimatedVolumeFit: 'Optimal', prepaymentFit: 'H', leadTimeTolerance: 'Sea/Both',
    typicalProcurementRoute: 'Via Partner', competitiveBrandExposure: 'Uses multiple global brands',
    opennessToNewBrand: 'M', decisionMakerCommercial: '—', decisionMakerTechnical: '—',
    contactDetails: '—', engagementStatus: 'New',
    suggestedPitchAngle: 'Value + availability + tech support',
    nextAction: 'Intro call + capability checklist', priority: 'P1', fitScore: '85',
    notesRisks: 'Validate: payment practice + stocking ability',
    importCapability: 'Y', warehousingAbility: 'Y', serviceCapability: 'M',
    portfolioAdjacentProducts: 'RO skids, antiscalants', channelModelFit: 'Non-exclusive',
    marginExpectation: '—',
  },
  {
    segment: 'Channel', companyName: 'Sample Partner B', companyType: 'Sales Agent',
    hqCityState: 'Chennai, TN', coverage: 'South India',
    primaryApplications: 'Desal; Industrial Reuse', buyingRole: 'Influencer',
    whyAFit: 'Strong EPC relationships; coastal focus',
    estimatedVolumeFit: 'Project', prepaymentFit: 'M', leadTimeTolerance: 'Sea/Air',
    typicalProcurementRoute: 'Via EPC', competitiveBrandExposure: 'Brand-led specs common',
    opennessToNewBrand: 'M', decisionMakerCommercial: '—', decisionMakerTechnical: '—',
    contactDetails: '—', engagementStatus: 'New',
    suggestedPitchAngle: 'Entry via pilot + EPC specs',
    nextAction: 'Map EPC links + shortlist projects', priority: 'P2', fitScore: '72',
    notesRisks: 'Need to confirm importer of record',
    importCapability: 'N', warehousingAbility: 'N', serviceCapability: 'L',
    portfolioAdjacentProducts: 'Engineering supplies', channelModelFit: 'Exclusive',
    marginExpectation: '—',
  },
  {
    segment: 'Channel', companyName: 'Sample Partner C', companyType: 'Stockist',
    hqCityState: 'Ahmedabad, GJ', coverage: 'Gujarat',
    primaryApplications: 'Industrial Reuse', buyingRole: 'Buyer',
    whyAFit: 'Quick replacement supply; industrial cluster access',
    estimatedVolumeFit: 'Minimum', prepaymentFit: 'H', leadTimeTolerance: 'Air/Both',
    typicalProcurementRoute: 'Direct', competitiveBrandExposure: 'Mix of brands',
    opennessToNewBrand: 'H', decisionMakerCommercial: '—', decisionMakerTechnical: '—',
    contactDetails: '—', engagementStatus: 'New',
    suggestedPitchAngle: 'Fast delivery for replacement demand',
    nextAction: 'Share product range + MOQ', priority: 'P2', fitScore: '70',
    notesRisks: 'Check technical support depth',
    importCapability: 'Y', warehousingAbility: 'Y', serviceCapability: 'L',
    portfolioAdjacentProducts: 'Pumps, valves, filters', channelModelFit: 'Non-exclusive',
    marginExpectation: '—',
  },
  {
    segment: 'Channel', companyName: 'Sample Partner D', companyType: 'System House',
    hqCityState: 'Pune, MH', coverage: 'Pan-India',
    primaryApplications: 'Industrial Reuse', buyingRole: 'Specifier + Buyer',
    whyAFit: 'Builds skids; can bundle membranes',
    estimatedVolumeFit: 'Optimal', prepaymentFit: 'M', leadTimeTolerance: 'Both',
    typicalProcurementRoute: 'Direct', competitiveBrandExposure: 'Prefers incumbent brands',
    opennessToNewBrand: 'L', decisionMakerCommercial: '—', decisionMakerTechnical: '—',
    contactDetails: '—', engagementStatus: 'New',
    suggestedPitchAngle: 'Cost-performance swap + support tools',
    nextAction: 'Offer trial + equivalence mapping', priority: 'P3', fitScore: '60',
    notesRisks: 'May request credit terms',
    importCapability: 'Y', warehousingAbility: 'N', serviceCapability: 'M',
    portfolioAdjacentProducts: 'RO skids', channelModelFit: 'Non-exclusive',
    marginExpectation: '—',
  },
  {
    segment: 'Channel', companyName: 'Sample Partner E', companyType: 'Regional Distributor',
    hqCityState: 'Kochi, KL', coverage: 'Kerala + Coastal',
    primaryApplications: 'Desal', buyingRole: 'Buyer',
    whyAFit: 'Coastal demand; marine/industrial customers',
    estimatedVolumeFit: 'Minimum', prepaymentFit: 'H', leadTimeTolerance: 'Sea',
    typicalProcurementRoute: 'Via Partner', competitiveBrandExposure: 'Incumbent global brands',
    opennessToNewBrand: 'M', decisionMakerCommercial: '—', decisionMakerTechnical: '—',
    contactDetails: '—', engagementStatus: 'New',
    suggestedPitchAngle: 'Desal niche + reliable lead time',
    nextAction: 'Qualify desal customer list', priority: 'P3', fitScore: '58',
    notesRisks: 'Assess seawater project pipeline',
    importCapability: 'Y', warehousingAbility: 'Y', serviceCapability: 'M',
    portfolioAdjacentProducts: 'Piping, filtration', channelModelFit: 'Non-exclusive',
    marginExpectation: '—',
  },
]

const channelPlaceholder: ChannelPartnerRow = {
  segment: 'xx', companyName: 'xx', companyType: 'xx', hqCityState: 'xx', coverage: 'xx',
  primaryApplications: 'xx', buyingRole: 'xx', whyAFit: 'xx', estimatedVolumeFit: 'xx',
  prepaymentFit: 'xx', leadTimeTolerance: 'xx', typicalProcurementRoute: 'xx',
  competitiveBrandExposure: 'xx', opennessToNewBrand: 'xx', decisionMakerCommercial: 'xx',
  decisionMakerTechnical: 'xx', contactDetails: 'xx', engagementStatus: 'xx',
  suggestedPitchAngle: 'xx', nextAction: 'xx', priority: 'xx', fitScore: 'xx',
  notesRisks: 'xx', importCapability: 'xx', warehousingAbility: 'xx', serviceCapability: 'xx',
  portfolioAdjacentProducts: 'xx', channelModelFit: 'xx', marginExpectation: 'xx',
}

const allChannelRows: ChannelPartnerRow[] = [
  ...channelSampleData,
  ...Array.from({ length: 10 }, () => ({ ...channelPlaceholder })),
]

// ─── EPC DATA ───

interface EpcRow {
  segment: string
  companyName: string
  companyType: string
  hqCityState: string
  coverage: string
  primaryApplications: string
  buyingRole: string
  whyAFit: string
  estimatedVolumeFit: string
  prepaymentFit: string
  leadTimeTolerance: string
  typicalProcurementRoute: string
  competitiveBrandExposure: string
  opennessToNewBrand: string
  decisionMakerCommercial: string
  decisionMakerTechnical: string
  contactDetails: string
  engagementStatus: string
  suggestedPitchAngle: string
  nextAction: string
  priority: string
  fitScore: string
  notesRisks: string
  typicalProjectTypes: string
  recentProjectSignals: string
  preferredMembraneBrands: string
  decisionInfluenceStage: string
  keyClientIndustries: string
}

const epcSampleData: EpcRow[] = [
  {
    segment: 'EPC', companyName: 'Sample EPC A', companyType: 'Industrial Water EPC',
    hqCityState: 'Vadodara, GJ', coverage: 'Gujarat + Pan-India',
    primaryApplications: 'Industrial Reuse', buyingRole: 'Specifier',
    whyAFit: 'Design influence; industrial wastewater reuse focus',
    estimatedVolumeFit: 'Project', prepaymentFit: 'M', leadTimeTolerance: 'Sea/Air',
    typicalProcurementRoute: 'Via EPC', competitiveBrandExposure: 'Major brands specified',
    opennessToNewBrand: 'M', decisionMakerCommercial: '—', decisionMakerTechnical: '—',
    contactDetails: '—', engagementStatus: 'New',
    suggestedPitchAngle: 'Pilot + spec-in for next project',
    nextAction: 'Identify active bids + tech meeting', priority: 'P1', fitScore: '82',
    notesRisks: 'Need project signals validation', typicalProjectTypes: 'Industrial',
    recentProjectSignals: 'Tender in pipeline (demo)', preferredMembraneBrands: 'Brand X/Y',
    decisionInfluenceStage: 'Design', keyClientIndustries: 'Textiles/Chemicals',
  },
  {
    segment: 'EPC', companyName: 'Sample EPC B', companyType: 'Municipal EPC',
    hqCityState: 'Delhi NCR', coverage: 'North India',
    primaryApplications: 'Municipal Reuse', buyingRole: 'Influencer',
    whyAFit: 'Works with utilities; long cycles',
    estimatedVolumeFit: 'Project', prepaymentFit: 'L', leadTimeTolerance: 'Sea',
    typicalProcurementRoute: 'Via EPC', competitiveBrandExposure: 'Brand-led tender specs',
    opennessToNewBrand: 'L', decisionMakerCommercial: '—', decisionMakerTechnical: '—',
    contactDetails: '—', engagementStatus: 'New',
    suggestedPitchAngle: 'Long-term spec strategy',
    nextAction: 'Map upcoming STP reuse projects', priority: 'P3', fitScore: '55',
    notesRisks: 'Payment terms may differ from prepayment', typicalProjectTypes: 'Municipal',
    recentProjectSignals: 'Project references (demo)', preferredMembraneBrands: 'Brand A',
    decisionInfluenceStage: 'Procurement', keyClientIndustries: 'Utilities',
  },
  {
    segment: 'EPC', companyName: 'Sample EPC C', companyType: 'Desal EPC',
    hqCityState: 'Chennai, TN', coverage: 'Coastal South',
    primaryApplications: 'Desal', buyingRole: 'Specifier',
    whyAFit: 'Direct seawater RO relevance',
    estimatedVolumeFit: 'Project', prepaymentFit: 'M', leadTimeTolerance: 'Both',
    typicalProcurementRoute: 'Via EPC', competitiveBrandExposure: 'Seawater leaders',
    opennessToNewBrand: 'M', decisionMakerCommercial: '—', decisionMakerTechnical: '—',
    contactDetails: '—', engagementStatus: 'New',
    suggestedPitchAngle: 'High rejection seawater positioning',
    nextAction: 'Share seawater datasheet + case', priority: 'P2', fitScore: '74',
    notesRisks: 'Acceptance of new brand to validate', typicalProjectTypes: 'Desal',
    recentProjectSignals: 'Coastal monitoring (demo)', preferredMembraneBrands: 'Brand S',
    decisionInfluenceStage: 'Design', keyClientIndustries: 'Desal/Ports',
  },
  {
    segment: 'EPC', companyName: 'Sample EPC D', companyType: 'ZLD/ETP EPC',
    hqCityState: 'Surat, GJ', coverage: 'West India',
    primaryApplications: 'Industrial Reuse', buyingRole: 'Specifier + Influencer',
    whyAFit: 'Textile cluster exposure',
    estimatedVolumeFit: 'Optimal', prepaymentFit: 'H', leadTimeTolerance: 'Air/Both',
    typicalProcurementRoute: 'Via EPC', competitiveBrandExposure: 'Mixed',
    opennessToNewBrand: 'H', decisionMakerCommercial: '—', decisionMakerTechnical: '—',
    contactDetails: '—', engagementStatus: 'New',
    suggestedPitchAngle: 'Textile dye effluent reuse story',
    nextAction: 'Shortlist textile clients', priority: 'P1', fitScore: '86',
    notesRisks: 'Great fit if prepayment workable', typicalProjectTypes: 'Industrial',
    recentProjectSignals: 'Cluster activity (demo)', preferredMembraneBrands: 'Mixed',
    decisionInfluenceStage: 'Design', keyClientIndustries: 'Textiles',
  },
  {
    segment: 'EPC', companyName: 'Sample EPC E', companyType: 'Water Infra EPC',
    hqCityState: 'Hyderabad, TS', coverage: 'South + Central',
    primaryApplications: 'Municipal Reuse; Industrial Reuse', buyingRole: 'Influencer',
    whyAFit: 'Portfolio includes WTP/STP + industrial',
    estimatedVolumeFit: 'Optimal', prepaymentFit: 'M', leadTimeTolerance: 'Sea',
    typicalProcurementRoute: 'Via EPC', competitiveBrandExposure: 'Incumbent brands',
    opennessToNewBrand: 'M', decisionMakerCommercial: '—', decisionMakerTechnical: '—',
    contactDetails: '—', engagementStatus: 'New',
    suggestedPitchAngle: 'Bundle: performance + support',
    nextAction: 'Intro + understand spec process', priority: 'P2', fitScore: '68',
    notesRisks: 'Confirm procurement route', typicalProjectTypes: 'Mixed',
    recentProjectSignals: 'Awards/news (demo)', preferredMembraneBrands: 'Brand B',
    decisionInfluenceStage: 'Bid', keyClientIndustries: 'Municipal/Industrial',
  },
]

const epcPlaceholder: EpcRow = {
  segment: 'xx', companyName: 'xx', companyType: 'xx', hqCityState: 'xx', coverage: 'xx',
  primaryApplications: 'xx', buyingRole: 'xx', whyAFit: 'xx', estimatedVolumeFit: 'xx',
  prepaymentFit: 'xx', leadTimeTolerance: 'xx', typicalProcurementRoute: 'xx',
  competitiveBrandExposure: 'xx', opennessToNewBrand: 'xx', decisionMakerCommercial: 'xx',
  decisionMakerTechnical: 'xx', contactDetails: 'xx', engagementStatus: 'xx',
  suggestedPitchAngle: 'xx', nextAction: 'xx', priority: 'xx', fitScore: 'xx',
  notesRisks: 'xx', typicalProjectTypes: 'xx', recentProjectSignals: 'xx',
  preferredMembraneBrands: 'xx', decisionInfluenceStage: 'xx', keyClientIndustries: 'xx',
}

const allEpcRows: EpcRow[] = [
  ...epcSampleData,
  ...Array.from({ length: 10 }, () => ({ ...epcPlaceholder })),
]

// ─── TABLE RENDERERS ───

function renderEndUserTable() {
  return (
    <div>
      <div className="px-6 py-3 border-b border-gray-200">
        <p className="text-xs text-gray-600 italic">
          Identifies plants/utilities that directly consume membranes and can become repeat customers. Helps Membranium prioritize end-users with immediate replacement/expansion needs, clear pain points, and reachable decision chains (operations + procurement + influencer).
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[11px]" style={{ minWidth: '3800px' }}>
          <thead>
            <tr>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold whitespace-nowrap`} style={{ minWidth: '70px' }}>Segment</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold whitespace-nowrap`} style={{ minWidth: '160px' }}>Company Name</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '130px' }}>Company Type<br />(Sub-segment)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold whitespace-nowrap`} style={{ minWidth: '90px' }}>HQ City/State</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '110px' }}>Coverage<br />(States/Regions)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '150px' }}>Primary Applications<br />(Desal / Industrial Reuse /<br />Municipal Reuse)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '120px' }}>Buying Role<br />(Specifier / Buyer /<br />Influencer)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '180px' }}>Why a Fit<br />(1–2 lines)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '130px' }}>Estimated Volume Fit<br />(Min/Optimal/Project)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '100px' }}>Prepayment Fit<br />(H/M/L)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '120px' }}>Lead-time Tolerance<br />(Sea/Air/Both)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '150px' }}>Typical Procurement Route<br />(Direct / via EPC /<br />via Partner)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '150px' }}>Competitive Brand Exposure<br />(Known brands in use)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '110px' }}>Openness to New<br />Brand (H/M/L)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '150px' }}>Decision Maker –<br />Commercial<br />(Name/Title)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '150px' }}>Decision Maker –<br />Technical<br />(Name/Title)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '130px' }}>Contact Details<br />(Email/Ph)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '140px' }}>Engagement Status<br />(New / Contacted /<br />Meeting / RFQ / Closed)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '160px' }}>Suggested Pitch Angle</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '150px' }}>Next Action</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '80px' }}>Priority<br />(P1/P2/P3)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '80px' }}>Fit Score<br />(0–100)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '140px' }}>Notes / Risks</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '110px' }}>Site Type<br />(Plant/Utility/<br />Cluster)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '120px' }}>Water Source<br />(Sea/Brackish/<br />Industrial Effluent)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '120px' }}>Treatment Objective<br />(Desal/Reuse/<br />Discharge)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '110px' }}>Plant Capacity Band<br />(Indicative)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '140px' }}>Membrane Consumption<br />Signal<br />(Replacement/Expansion/<br />New)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '150px' }}>Current Pain Points<br />(Cost/Lead time/<br />Performance/Fouling)</th>
            </tr>
          </thead>
          <tbody>
            {allEndUserRows.map((row, index) => {
              const isPlaceholder = row.companyName === 'xx'
              const rowBg = index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
              return (
                <tr key={index} className={`${rowBg} hover:bg-blue-50 transition-colors`}>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.segment}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black font-medium`}>{row.companyName}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.companyType}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.hqCityState}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.coverage}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.primaryApplications}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.buyingRole}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black`}>{row.whyAFit}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.estimatedVolumeFit}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.prepaymentFit}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.leadTimeTolerance}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.typicalProcurementRoute}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.competitiveBrandExposure}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.opennessToNewBrand}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.decisionMakerCommercial}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.decisionMakerTechnical}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.contactDetails}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.engagementStatus}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black`}>{row.suggestedPitchAngle}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black`}>{row.nextAction}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-center`}>
                    {!isPlaceholder ? (
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${getPriorityColor(row.priority)}`}>{row.priority}</span>
                    ) : (<span className="text-black">{row.priority}</span>)}
                  </td>
                  <td className={`${cellBorder} px-2 py-1.5 text-center`}>
                    {!isPlaceholder ? (
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${getFitScoreColor(row.fitScore)}`}>{row.fitScore}</span>
                    ) : (<span className="text-black">{row.fitScore}</span>)}
                  </td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black`}>{row.notesRisks}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.siteType}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.waterSource}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.treatmentObjective}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.plantCapacityBand}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.membraneConsumptionSignal}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black`}>{row.currentPainPoints}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function renderChannelPartnerTable() {
  return (
    <div>
      <div className="px-6 py-3 border-b border-gray-200">
        <p className="text-xs text-gray-600 italic">
          Identifies import-capable partners who can stock/sell/support Membranium RO seawater membranes in India. Helps build a reliable export channel by filtering partners for prepayment compatibility, order-size fit, lead-time tolerance, and ability to generate repeat orders.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[11px]" style={{ minWidth: '3800px' }}>
          <thead>
            <tr>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold whitespace-nowrap`} style={{ minWidth: '70px' }}>Segment</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold whitespace-nowrap`} style={{ minWidth: '160px' }}>Company Name</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '130px' }}>Company Type<br />(Sub-segment)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold whitespace-nowrap`} style={{ minWidth: '90px' }}>HQ City/State</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '110px' }}>Coverage<br />(States/Regions)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '150px' }}>Primary Applications<br />(Desal / Industrial Reuse /<br />Municipal Reuse)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '120px' }}>Buying Role<br />(Specifier / Buyer /<br />Influencer)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '180px' }}>Why a Fit<br />(1–2 lines)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '130px' }}>Estimated Volume Fit<br />(Min/Optimal/Project)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '100px' }}>Prepayment Fit<br />(H/M/L)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '120px' }}>Lead-time Tolerance<br />(Sea/Air/Both)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '150px' }}>Typical Procurement Route<br />(Direct / via EPC /<br />via Partner)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '150px' }}>Competitive Brand Exposure<br />(Known brands in use)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '110px' }}>Openness to New<br />Brand (H/M/L)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '150px' }}>Decision Maker –<br />Commercial<br />(Name/Title)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '150px' }}>Decision Maker –<br />Technical<br />(Name/Title)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '140px' }}>Contact Details<br />(Email/Phone/LinkedIn)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '140px' }}>Engagement Status<br />(New / Contacted /<br />Meeting / RFQ / Closed)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '160px' }}>Suggested Pitch Angle</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '150px' }}>Next Action</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '80px' }}>Priority<br />(P1/P2/P3)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '80px' }}>Fit Score<br />(0–100)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '160px' }}>Notes / Risks</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '100px' }}>Import Capability<br />(Y/N)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '120px' }}>Warehousing/<br />Stocking Ability<br />(Y/N)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '120px' }}>Service Capability<br />(Installation/AMC)<br />(H/M/L)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '160px' }}>Portfolio Adjacent Products<br />(RO plants/chemicals/etc.)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '130px' }}>Channel Model Fit<br />(Exclusive/<br />Non-exclusive)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '120px' }}>Margin Expectation<br />(Indicative)</th>
            </tr>
          </thead>
          <tbody>
            {allChannelRows.map((row, index) => {
              const isPlaceholder = row.companyName === 'xx'
              const rowBg = index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
              return (
                <tr key={index} className={`${rowBg} hover:bg-blue-50 transition-colors`}>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.segment}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black font-medium`}>{row.companyName}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.companyType}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.hqCityState}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.coverage}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.primaryApplications}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.buyingRole}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black`}>{row.whyAFit}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.estimatedVolumeFit}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.prepaymentFit}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.leadTimeTolerance}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.typicalProcurementRoute}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.competitiveBrandExposure}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.opennessToNewBrand}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.decisionMakerCommercial}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.decisionMakerTechnical}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.contactDetails}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.engagementStatus}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black`}>{row.suggestedPitchAngle}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black`}>{row.nextAction}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-center`}>
                    {!isPlaceholder ? (
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${getPriorityColor(row.priority)}`}>{row.priority}</span>
                    ) : (<span className="text-black">{row.priority}</span>)}
                  </td>
                  <td className={`${cellBorder} px-2 py-1.5 text-center`}>
                    {!isPlaceholder ? (
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${getFitScoreColor(row.fitScore)}`}>{row.fitScore}</span>
                    ) : (<span className="text-black">{row.fitScore}</span>)}
                  </td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black`}>{row.notesRisks}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.importCapability}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.warehousingAbility}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.serviceCapability}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.portfolioAdjacentProducts}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.channelModelFit}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.marginExpectation}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function renderEpcTable() {
  return (
    <div>
      <div className="px-6 py-3 border-b border-gray-200">
        <p className="text-xs text-gray-600 italic">
          Maps EPCs that influence membrane specifications and project procurement. Helps Membranium get spec-in on desalination and industrial reuse projects by identifying active pipeline signals and the exact stage/people where membrane brands are decided.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[11px]" style={{ minWidth: '3800px' }}>
          <thead>
            <tr>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold whitespace-nowrap`} style={{ minWidth: '70px' }}>Segment</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold whitespace-nowrap`} style={{ minWidth: '160px' }}>Company Name</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '130px' }}>Company Type<br />(Sub-segment)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold whitespace-nowrap`} style={{ minWidth: '90px' }}>HQ City/State</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '110px' }}>Coverage<br />(States/Regions)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '150px' }}>Primary Applications<br />(Desal / Industrial Reuse /<br />Municipal Reuse)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '120px' }}>Buying Role<br />(Specifier / Buyer /<br />Influencer)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '180px' }}>Why a Fit<br />(1–2 lines)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '130px' }}>Estimated Volume Fit<br />(Min/Optimal/Project)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '100px' }}>Prepayment Fit<br />(H/M/L)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '120px' }}>Lead-time Tolerance<br />(Sea/Air/Both)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '150px' }}>Typical Procurement<br />Route (Direct / via<br />EPC / via Partner)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '150px' }}>Competitive Brand Exposure<br />(Known brands in use)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '110px' }}>Openness to New<br />Brand (H/M/L)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '150px' }}>Decision Maker –<br />Commercial<br />(Name/Title)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '150px' }}>Decision Maker –<br />Technical<br />(Name/Title)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '140px' }}>Contact Details<br />(Email/Phone/LinkedIn)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '140px' }}>Engagement Status<br />(New / Contacted /<br />Meeting / RFQ / Closed)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '160px' }}>Suggested Pitch Angle</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '150px' }}>Next Action</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '80px' }}>Priority<br />(P1/P2/P3)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '80px' }}>Fit Score<br />(0–100)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '160px' }}>Notes / Risks</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '130px' }}>Typical Project Types<br />(Municipal/Industrial/<br />Desal)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '160px' }}>Recent Project Signals<br />(Tenders/News/<br />References)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '130px' }}>Preferred Membrane<br />Brands</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '130px' }}>Decision Influence<br />Stage<br />(Design/Bid/<br />Procurement)</th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-2 py-2 text-center font-semibold`} style={{ minWidth: '130px' }}>Key Client Industries</th>
            </tr>
          </thead>
          <tbody>
            {allEpcRows.map((row, index) => {
              const isPlaceholder = row.companyName === 'xx'
              const rowBg = index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
              return (
                <tr key={index} className={`${rowBg} hover:bg-blue-50 transition-colors`}>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.segment}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black font-medium`}>{row.companyName}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.companyType}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.hqCityState}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.coverage}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.primaryApplications}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.buyingRole}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black`}>{row.whyAFit}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.estimatedVolumeFit}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.prepaymentFit}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.leadTimeTolerance}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.typicalProcurementRoute}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.competitiveBrandExposure}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.opennessToNewBrand}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.decisionMakerCommercial}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.decisionMakerTechnical}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.contactDetails}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.engagementStatus}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black`}>{row.suggestedPitchAngle}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black`}>{row.nextAction}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-center`}>
                    {!isPlaceholder ? (
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${getPriorityColor(row.priority)}`}>{row.priority}</span>
                    ) : (<span className="text-black">{row.priority}</span>)}
                  </td>
                  <td className={`${cellBorder} px-2 py-1.5 text-center`}>
                    {!isPlaceholder ? (
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${getFitScoreColor(row.fitScore)}`}>{row.fitScore}</span>
                    ) : (<span className="text-black">{row.fitScore}</span>)}
                  </td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black`}>{row.notesRisks}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.typicalProjectTypes}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.recentProjectSignals}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.preferredMembraneBrands}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.decisionInfluenceStage}</td>
                  <td className={`${cellBorder} px-2 py-1.5 text-black text-center`}>{row.keyClientIndustries}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─── DATA DICTIONARY ───

interface DataDictionaryRow {
  columnInsight: string
  whatWeCapture: string
  howItHelpsMembranium: string
}

const dataDictionaryRows: DataDictionaryRow[] = [
  {
    columnInsight: 'Company Type (Sub-segment)',
    whatWeCapture: 'Importer, distributor, EPC type, OEM type, industrial sector, etc.',
    howItHelpsMembranium: 'Targets the right buying route (direct vs EPC vs channel).',
  },
  {
    columnInsight: 'Buying Role',
    whatWeCapture: 'Specifier vs buyer vs influencer roles',
    howItHelpsMembranium: 'Focuses outreach on decision makers who can convert to RFQs.',
  },
  {
    columnInsight: 'Primary Applications',
    whatWeCapture: 'Desal / industrial reuse / municipal reuse',
    howItHelpsMembranium: 'Aligns SW RO positioning to highest-fit use cases.',
  },
  {
    columnInsight: 'Estimated Volume Fit',
    whatWeCapture: 'Maps each lead to minimum / optimal / project order bands',
    howItHelpsMembranium: 'Keeps pipeline realistic vs target order sizes.',
  },
  {
    columnInsight: 'Prepayment Fit',
    whatWeCapture: 'High/Medium/Low likelihood of accepting 100% prepayment',
    howItHelpsMembranium: 'Avoids leads that require credit terms.',
  },
  {
    columnInsight: 'Lead-time Tolerance',
    whatWeCapture: 'Sea vs air vs both; urgency patterns',
    howItHelpsMembranium: 'Helps plan pilots vs bulk orders and manage expectations.',
  },
  {
    columnInsight: 'Competitive Brand Exposure',
    whatWeCapture: 'Which brands are currently used or specified',
    howItHelpsMembranium: 'Supports replacement messaging and switching strategy.',
  },
  {
    columnInsight: 'Openness to New Brand',
    whatWeCapture: 'Qualitative score from signals + validation',
    howItHelpsMembranium: 'Prioritizes leads likely to trial and adopt.',
  },
  {
    columnInsight: 'Project Signals / Installed Base',
    whatWeCapture: 'Tender signals, expansions, replacement cycles',
    howItHelpsMembranium: 'Surfaces near-term opportunities (not generic contacts).',
  },
  {
    columnInsight: 'Service Capability / After-sales',
    whatWeCapture: 'Partner/OEM service readiness',
    howItHelpsMembranium: 'Reduces adoption friction in India (commissioning + support).',
  },
  {
    columnInsight: 'Suggested Pitch Angle',
    whatWeCapture: 'Best wedge message per segment/use case',
    howItHelpsMembranium: 'Standardizes and speeds sales conversations.',
  },
  {
    columnInsight: 'Next Action',
    whatWeCapture: 'Exact next step (intro, technical meet, pilot, etc.)',
    howItHelpsMembranium: 'Turns the database into an execution plan.',
  },
  {
    columnInsight: 'Priority + Fit Score',
    whatWeCapture: 'Scoring model combining payment/volume/logistics/fit',
    howItHelpsMembranium: 'Enables systematic calling + forecasting.',
  },
]

function renderDataDictionaryTable() {
  return (
    <div>
      <div className="px-6 py-3 border-b border-gray-200">
        <p className="text-xs text-gray-600 italic">
          Use this sheet to understand the insights we capture for each entity to match Membranium&apos;s requirements (order bands, prepayment, lead times, and buying route).
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[11px]" style={{ minWidth: '900px' }}>
          <thead>
            <tr>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-4 py-3 text-left font-semibold`} style={{ minWidth: '200px' }}>
                Column / Insight
              </th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-4 py-3 text-left font-semibold`} style={{ minWidth: '350px' }}>
                What we capture
              </th>
              <th className={`${headerBg} ${headerText} ${cellBorder} px-4 py-3 text-left font-semibold`} style={{ minWidth: '350px' }}>
                How it helps Membranium
              </th>
            </tr>
          </thead>
          <tbody>
            {dataDictionaryRows.map((row, index) => {
              const rowBg = index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
              return (
                <tr key={index} className={`${rowBg} hover:bg-blue-50 transition-colors`}>
                  <td className={`${cellBorder} px-4 py-2.5 text-black font-medium`}>{row.columnInsight}</td>
                  <td className={`${cellBorder} px-4 py-2.5 text-black`}>{row.whatWeCapture}</td>
                  <td className={`${cellBorder} px-4 py-2.5 text-black`}>{row.howItHelpsMembranium}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─── MAIN COMPONENT ───

const SECTIONS = [
  {
    title: 'End Users (Industrial Utilities + Desal Operators) — India Target Buyer Database (RO SW 4" & 8")',
    renderer: renderEndUserTable,
  },
  {
    title: 'Channel Partners / Local Reps / Importers — India Target Buyer Database (RO SW 4" & 8")',
    renderer: renderChannelPartnerTable,
  },
  {
    title: 'EPC / Engineering Firms — India Target Buyer Database (RO SW 4" & 8")',
    renderer: renderEpcTable,
  },
  {
    title: 'DATA DICTIONARY — What each column tells you (and how it helps close deals)',
    renderer: renderDataDictionaryTable,
  },
]

export default function CustomerIntelligenceDatabase() {
  const [openSection, setOpenSection] = useState<number | null>(0)

  const toggleSection = (index: number) => {
    setOpenSection(openSection === index ? null : index)
  }

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-6">Customer Intelligence Database</h2>

      {SECTIONS.map((section, index) => (
        <CollapsibleSection
          key={section.title}
          title={section.title}
          isOpen={openSection === index}
          onToggle={() => toggleSection(index)}
        >
          {section.renderer()}
        </CollapsibleSection>
      ))}
    </div>
  )
}
