import Link from 'next/link';
import { pseoService } from '@/lib/pseo';
import { BrandMark, HeroArt } from '@/components/identity';
import { LangText } from '@/components/lang-text';
import SiteLinks, { portfolioHref } from '@/components/site-links';
import { type AgencyStatus, readinessCopy } from '@/lib/readiness';
import { site } from '@/lib/site';
import { serviceFlow } from '@/lib/service-flow';
import { FlowDiagram } from '@bookchaowalit/ui-flow-diagram';
import '@bookchaowalit/ui-flow-diagram/styles.css';


// Home page as a mission brief: one narrow document between two banners, numbered
// paragraphs (situation, mission, tasking, execution) and an end-of-brief authorization block.
export default function HomePage() {
  const readiness = readinessCopy(site.status);
  // Widened so the same page compiles for every vertical, whatever its status literal.
  const locked = (site.status as AgencyStatus) === 'locked';
  const servicePath = `/services/${pseoService.slug}`;
  const briefNo = String(site.number).padStart(2, '0');

  return (
    <div className={`site-shell archetype-${site.design.archetype} brief-shell`} data-site={site.slug}>
      <p className="brief-banner" lang="en"><span>SHOWCASE BRIEF</span></p>
      <header className="site-header brief-header">
        <a className="brand" href="#top">
          <BrandMark />
          <span><strong>{site.name}</strong><small>{site.thaiName}</small></span>
        </a>
        <nav aria-label="เมนูหลัก"><a href="#offer">ขอบเขต</a><a href="#readiness">ความพร้อม</a><Link href={servicePath}>บริการ</Link></nav>
      </header>

      <main id="main-content" className="brief-main">
        <article className="brief-doc">
          <div id="top" className="brief-head">
            <div className="brief-ref" lang="en"><span>BRIEF NO. {briefNo}</span></div>
            <dl className="brief-fields">
              <div><dt>สำหรับใคร</dt><dd><LangText text={site.buyer} /></dd></div>
              <div><dt>เริ่มจาก</dt><dd><LangText text={site.offer} /></dd></div>
              <div><dt>สถานะ</dt><dd>{readiness.label}</dd></div>
            </dl>
            <h1><LangText text={site.promise} /></h1>
            <p className="brief-thesis"><LangText text={site.design.thesis} /></p>
            <div className="hero-actions">
              <a className="primary-link" href="#offer">{site.cta}<span className="link-mark" aria-hidden="true" /></a>
              {locked ? <span className="status-badge">ยังไม่เปิดรับงาน</span> : null}
            </div>
            {/* No portfolio link here: the authorization block below holds the page's one link to it (pSEO plan). */}
            {locked ? <p className="locked-note"><LangText text={site.fit} /></p> : null}
            <Link className="pseo-home-link" href={servicePath}>ดูรายละเอียดบริการ <span aria-hidden="true">↗</span></Link>
          </div>

          <figure className="brief-encl">
            <span className="brief-encl-tag" lang="en">ENCL. A</span>
            <HeroArt />
            <figcaption className="artifact-caption"><LangText text={site.design.artifactCaption} /></figcaption>
          </figure>

          <section className="brief-para" aria-labelledby="brief-situation">
            <span className="brief-num" aria-hidden="true">1.</span>
            <div>
              <p className="brief-tag" lang="en">SITUATION</p>
              <h2 id="brief-situation">โจทย์ของคุณ</h2>
              <p className="brief-body"><LangText text={site.problem} /></p>
            </div>
          </section>

          <section id="offer" className="brief-para" aria-labelledby="brief-mission">
            <span className="brief-num" aria-hidden="true">2.</span>
            <div>
              <p className="brief-tag" lang="en">MISSION</p>
              <h2 id="brief-mission"><LangText text={site.offer} /></h2>
              <p className="brief-body"><LangText text={site.offerDetail} /></p>
            </div>
          </section>

          <section className="brief-para" aria-labelledby="brief-tasking">
            <span className="brief-num" aria-hidden="true">3.</span>
            <div>
              <p className="brief-tag" lang="en">TASKING</p>
              <h2 id="brief-tasking">เรื่องที่ครอบคลุม</h2>
              <ol className="brief-tasks">
                {site.scopeLabels.map((item, index) => <li key={item}><span aria-hidden="true">3.{String.fromCharCode(97 + index)}</span><strong><LangText text={item} /></strong></li>)}
              </ol>
              <dl className="brief-terms">
                <div><dt>สิ่งที่จะได้</dt><dd><LangText text={pseoService.deliverables.join(' · ')} /></dd></div>
                <div><dt>ตอนนี้</dt><dd><LangText text={site.fit} /></dd></div>
              </dl>
            </div>
          </section>

          <section id="flow" className="brief-para flow-section" aria-labelledby="flow-title">
            <span className="brief-num" aria-hidden="true">4.</span>
            <div>
              <p className="brief-tag" lang="en">EXECUTION</p>
              <h2 id="flow-title">เริ่มอย่างไร</h2>
              <FlowDiagram spec={serviceFlow} ariaLabel={`${site.offer}: ${pseoService.workflow.join(' → ')}`} />
            </div>
          </section>

          <section id="readiness" className="brief-auth" aria-labelledby="brief-auth-title">
            <p className="brief-tag" lang="en">5. AUTHORIZATION</p>
            <h2 id="brief-auth-title">ตอนนี้เปิดรับงานหรือยัง</h2>
            <p className="brief-body">หน้านี้เป็นตัวอย่างแนวคิดบริการ ยังไม่มีแบบฟอร์มรับงานและไม่เก็บข้อมูลลูกค้า</p>
            <div className="readiness-note">
              <strong>{readiness.label}</strong>
              <p>{readiness.note}</p>
              {/* No inquiry call to action until the readiness gate opens intake (AGENTS.md); point to the portfolio instead. */}
              <a className="readiness-link" href={portfolioHref}>ดูทั้ง 14 กลุ่มงาน <span aria-hidden="true">↗</span></a>
            </div>
            <div className="brief-sign" aria-hidden="true" lang="en"><span>RELEASING AUTHORITY</span><span>DATE</span></div>
          </section>
        </article>
      </main>

      <p className="brief-banner brief-banner-end" lang="en"><span>END OF BRIEF</span></p>
      <footer className="site-footer brief-footer"><span>{site.name}</span><span>ตัวอย่างบริการ · ไม่มีชื่อหรือผลงานลูกค้า</span><SiteLinks /></footer>
    </div>
  );
}
