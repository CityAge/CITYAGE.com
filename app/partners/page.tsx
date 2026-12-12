import Link from 'next/link'
import { Metadata } from 'next'
import { MagazineHeader } from '@/components/magazine-header'
import { MagazineFooter } from '@/components/magazine-footer'

export const metadata: Metadata = {
  title: 'Knowledge Partners — CityAge',
  description: 'The firms, cities and institutions CityAge has worked with as knowledge partners.',
  alternates: { canonical: '/partners' },
}

const NAMES = [
  'ACEC',
  'AECOM',
  'AirSage',
  'Andersen Construction',
  'Arizona State University',
  'Autodesk',
  'Bank of China',
  'BC Business Council',
  'Bentley',
  'Bioenterprise',
  'Black & Veatch',
  'BridgeTower',
  'Burns & McDonnell',
  'Business Council of Canada',
  'California Water District',
  'Canada-Estonia Business Council',
  'CBRE',
  'CGI',
  'Cisco',
  'City of Abbotsford',
  'City of Kitchener',
  'City of Los Angeles',
  'City of Santa Monica',
  'City of Seattle',
  'City of Toronto',
  'City of Vancouver',
  'City of Waterloo',
  'City of Winnipeg',
  'City Possible',
  'Communitech',
  'CubicFarms',
  'Dell',
  'Deloitte',
  'DJC Oregon',
  'EDF',
  'Embassy of Estonia',
  'Emily Carr University',
  'Ewing Marion Kauffman Foundation',
  'EY',
  'Fairfax Economic Development Authority',
  'Farm Credit',
  'Fortis BC',
  'Fraser Valley',
  'Genetec',
  'Genome BC',
  'Google',
  'Government of Canada',
  'Greater London Authority',
  'Grimshaw',
  'Grosvenor Americas',
  'HDR',
  'Hitachi',
  'HNTB',
  'Houston Partners',
  'IBI Group',
  'IBM Watson',
  'IDEO',
  'Intel',
  'Intellectual Property Ontario',
  'Invest Ottawa',
  'Invest WindsorEssex',
  'InvestHK',
  'Jacobs',
  'Kansas City',
  'KPF',
  'KPMG',
  'Lixar',
  'MaRS',
  'Mastercard',
  'McMaster University',
  'Meridiam',
  'Metro Vancouver',
  'Microsoft',
  'Miller Hull',
  'NBBJ',
  'New York City',
  'NTT',
  'NYC Economic Development Corporation',
  'NYU',
  'Patriot One',
  'Perkins&Will',
  'PHEMI',
  'Populous',
  'Province of British Columbia',
  'PwC',
  'Reuters',
  'Rogers',
  'RXR',
  'SAP',
  'Shaw',
  'Shell Energy',
  'Siemens',
  'Simon Fraser University',
  'SNC-Lavalin',
  'SOM',
  'Space Camp',
  'Space Port Association',
  'St. Clair',
  'Stantec',
  'Sun Life Financial',
  'The Vancouver Sun',
  'ThoughtWire',
  'UCLA',
  'University of British Columbia',
  'University of Toronto',
  'University of Victoria',
  'University of Washington',
  'University of Waterloo',
  'University of Windsor',
  'Veolia',
  'Verizon',
  'VHB',
  'Wesgroup',
  'White & Case',
  'World Economic Forum',
  'WSP',
] as const

export default function PartnersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0A]">
      <MagazineHeader />

      <main className="flex-grow">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-16 md:pt-24 pb-24 md:pb-36">
          <div className="max-w-[820px] mx-auto text-center">
            <h1 className="type-kicker block mb-6">
              Knowledge Partners
            </h1>
            <p className="type-deck text-[#F2EEE4] mb-10">
              The organisations that have worked with CityAge since 2012.
            </p>
            <p className="type-body text-[#F2EEE4]">
              {NAMES.join(' · ')}
            </p>
            <p className="type-body text-[#F2EEE4] mt-12">
              To bring your organisation into a CityAge room,{' '}
              <Link href="/contact?subject=sponsoring" className="underline underline-offset-4 decoration-1 hover:decoration-2">
                write to us
              </Link>
              .
            </p>
          </div>
        </div>
      </main>

      <MagazineFooter />
    </div>
  )
}
