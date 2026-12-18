import { Reader } from '@/components/retrofuture/reader'
import { MagazineFooter } from '@/components/magazine-footer'
import styles from '@/components/retrofuture/reader.module.css'
import s from '../house.module.css'
import { Earth } from './earth'

export const metadata = {
  title: 'Purpose — CityAge',
  description:
    'Fifteen years ago, CityAge was founded on an image. The Earth at night. Two per cent of the surface, lit.',
  alternates: { canonical: '/purpose' },
}

export default function Purpose() {
  return (
    <Reader>
      <main>
        <header className={styles.opening}>
          <h1>The Urban <i>Planet.</i></h1>
          <p className={styles.deck}>Fifteen years ago, CityAge was founded on an image. The Earth at night. Two per cent of the surface, lit. A single web of lights where nearly everything that matters gets connected.</p>
        </header>
        <article className={styles.reading + ' ' + s.copy}>
          <Earth />
          <blockquote>“Cities, regions, even small hamlets in the Arctic — built on two per cent of the planet, producing more than 80 per cent of its GDP. Every structural challenge of our era — climate, capital, sovereignty — gets solved or doesn&apos;t get solved there.”<cite>— Miro Cernetig, Founder, CEO and Publisher</cite></blockquote>
          <p>Look at the map above closely and you&apos;ll see the web of lights has no centre. A port at the edge of the ice. A valley of engineers. A capital on a river. Each a point of light, each wired to the others by money, technology and the aspirations of people who build.</p>
          <p className={s.line}>Iqaluit can be as consequential as New York.</p>
          <section>
          <h2>What We Do</h2>
          <p>CityAge.com is an open platform for ideas and stories about the people shaping the Urban Planet. We welcome contributors who help us understand what is happening—and what comes next.</p>
          <p>Our focus is the two per cent of the Earth where most of us live. Where human and financial capital converge, decisions are made and innovation takes shape.</p>
          <p>Through our publication, events, films and campaigns, we bring people and ideas together.</p>
          <p>CityAge is non-partisan. We believe in a vigorous marketplace of ideas and welcome informed debate, fresh perspectives and strong disagreement. We have no interest in diatribes, conspiracy theories or polarization for its own sake.</p>
          <p className={s.line}>A small room of enormous influence.</p>
          <dl><div><dt>Forums</dt><dd>100+</dd></div><div><dt>Cities</dt><dd>50</dd></div><div><dt>Speakers</dt><dd>1,000+</dd></div><div><dt>In the network</dt><dd>18,000</dd></div></dl>
          </section>
          <section>
          <h2>Why We Do It</h2>
          <p>We brand big ideas and build the networks that put them in motion.</p>
          <p>CityAge puts ideas in motion.</p>
          <p>We help leaders turn ideas into action. We work with business and political leaders, researchers, innovators, philanthropists and others who build the Urban Planet.</p>
          <p>We amplify promising public policy ideas and bring people together to help shape and implement them. We help build brands, raise awareness, attract capital and form partnerships.</p>
          <p>Through our publication, events, films and campaigns, we connect ideas with the people who can make them happen.</p>
          </section>
          <section>
          <h2>What ideas do you want to put in motion?</h2>
          <a href="/contact?subject=contribute">Contribute a story or idea</a><a href="mailto:info@cityage.com">info@cityage.com</a>
          <a href="/subscribe">Subscribe</a>
          </section>
        </article>
      </main>
      <MagazineFooter />
    </Reader>
  )
}
