import { CityAgeMark, VerticalNav } from '@/components/magazine-header-chrome'
import { MagazineUtilityBar } from '@/components/magazine-header-menu'
import { MagazineStickyHeader } from '@/components/magazine-header-sticky'

export { HEADER_COMPRESSED_HEIGHT } from '@/components/magazine-header-chrome'
export { CityAgeMark } from '@/components/magazine-header-chrome'

export function MagazineHeader({
  hideRailOnPhone = false,
  mastheadIsH1 = false,
}: { hideRailOnPhone?: boolean; mastheadIsH1?: boolean } = {}) {
  return (
    <>
      <header className="bg-[#0B0B0A]">
        <MagazineUtilityBar />

        <div className="border-b border-[#F2EEE4] px-6 md:px-12 py-9 md:py-16">
          <div className="max-w-[1400px] mx-auto relative flex items-center justify-center">
            <div className="flex flex-col items-center">
              {/* On the home page the masthead is the page's main heading, for Google. */}
              {mastheadIsH1 ? (
                <h1 className="m-0">
                  <CityAgeMark id="cityage-masthead" tone="cream" size="large" />
                </h1>
              ) : (
                <CityAgeMark id="cityage-masthead" tone="cream" size="large" />
              )}
              <p className="mt-3 text-center font-serif italic text-[14px] md:text-[15px] leading-snug tracking-[0.02em] text-[#B8B2A4]">
                Intelligence for the Urban Planet
              </p>
            </div>
          </div>
        </div>

        <VerticalNav hideOnPhone={hideRailOnPhone} />
      </header>

      <MagazineStickyHeader hideRailOnPhone={hideRailOnPhone} />
    </>
  )
}
