import Link from 'next/link'
import { Metadata } from 'next'
import { Reader } from '@/components/retrofuture/reader'
import r from '@/components/retrofuture/reader.module.css'
import s from '@/components/retrofuture/interior.module.css'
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
    <Reader>
      <main>
        <header className={r.opening}>
          <h1>Knowledge <i>Partners</i></h1>
          <p className={r.deck}>The organisations that have worked with CityAge since 2012.</p>
        </header>
        <article className={r.reading + ' ' + s.copy}>
          <p className={s.names}>{NAMES.map(name => <span key={name}>{name}</span>)}</p>
          <p>To bring your organisation into a CityAge room, <Link href="/contact?subject=sponsoring">write to us</Link>.</p>
        </article>
      </main>
      <MagazineFooter />
    </Reader>
  )
}
