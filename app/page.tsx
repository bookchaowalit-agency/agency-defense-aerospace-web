import Link from 'next/link';
import { pseoService } from '@/lib/pseo';
import { LangText } from '@/components/lang-text';
import SiteLinks, { portfolioHref } from '@/components/site-links';
import { type AgencyStatus, readinessCopy } from '@/lib/readiness';
import { site } from '@/lib/site';
import { serviceFlow } from '@/lib/service-flow';
import { FlowDiagram } from '@bookchaowalit/ui-flow-diagram';
import '@bookchaowalit/ui-flow-diagram/styles.css';

function Artifact() {
  const labels = site.scope.slice(0, 4);

  switch (site.design.motif as string) {
    case 'editorial':
      return <div className="artifact artifact-editorial" aria-hidden="true"><span>NO. {String(site.number).padStart(2, '0')} / role scorecard</span><strong>Role scorecard</strong><ol className="editorial-rows"><li>ผลลัพธ์ที่ role ต้องส่ง</li><li>หลักฐานที่ใช้ตัดสินแต่ละข้อ</li><li>ผู้ตัดสินใจและจุดส่งต่อ</li></ol><i /><em>fit / proof / handoff</em></div>;
    case 'terminal':
      return <div className="artifact artifact-terminal" aria-hidden="true"><div className="terminal-top">READINESS_CONSOLE</div>{labels.map((label, index) => <div className="terminal-row" key={label}><span>{String(index + 1).padStart(2, '0')}</span><strong>{label}</strong><i /></div>)}<small>status: inspectable</small></div>;
    case 'blueprint':
      return <div className="artifact artifact-blueprint" aria-hidden="true"><span className="blueprint-axis blueprint-axis-x" /><span className="blueprint-axis blueprint-axis-y" /><span className="blueprint-node node-a" /><span className="blueprint-node node-b" /><span className="blueprint-node node-c" /><span className="blueprint-label label-a">ฐานเดิม</span><span className="blueprint-label label-b">ต้นแบบ</span><span className="blueprint-label label-c">ตรวจรับ</span><strong>ONE WORKFLOW</strong><small>baseline → prototype → acceptance</small></div>;
    case 'boardpaper':
      return <div className="artifact artifact-boardpaper" aria-hidden="true"><div className="boardpaper-head"><strong>CONTROL REGISTER</strong><span>REV / 01</span></div>{labels.map((label, index) => <div className="boardpaper-row" key={label}><span>0{index + 1}</span><strong>{label}</strong><i>owner / evidence</i></div>)}</div>;
    case 'dealroom':
      return <div className="artifact artifact-dealroom" aria-hidden="true"><div className="dealroom-ticker"><strong>FACT</strong><span>ASSUMPTION</span><em>GAP</em></div><div className="dealroom-bars"><i><b>ข้อเท็จจริง</b></i><i><b>สมมติฐาน</b></i><i><b>ช่องว่าง</b></i></div><small>DILIGENCE / TRACEABLE</small></div>;
    case 'fieldmanual':
      return <div className="artifact artifact-fieldmanual" aria-hidden="true"><div className="fieldmanual-stamp">FIELD<br />CHECK</div><div className="fieldmanual-route"><i /><i /><i /><i /></div><strong>ASSET / RISK / ACCEPTANCE</strong><small>HANDOFF MAP — REV A</small></div>;
    case 'labnote':
      return <div className="artifact artifact-labnote" aria-hidden="true"><span className="lab-orbit orbit-one" /><span className="lab-orbit orbit-two" /><span className="lab-node lab-node-a" /><span className="lab-node lab-node-b" /><span className="lab-node lab-node-c" /><strong>TECH → IP → MARKET</strong><small>unknowns remain visible</small></div>;
    case 'chambers':
      return <div className="artifact artifact-chambers" aria-hidden="true"><div className="chambers-seal">ก</div><div className="chambers-rule" /><strong>สิทธิ / หน้าที่ / ผู้รับผิดชอบ</strong><em>RIGHT / DUTY / OWNER</em><small>CAPABILITY FOLIO / FUTURE</small></div>;
    case 'capitalledger':
      return <div className="artifact artifact-capitalledger" aria-hidden="true"><div className="ledger-head"><strong>CAPITAL LEDGER</strong><span>THESIS</span></div>{labels.slice(0, 3).map((label, index) => <div className="ledger-row" key={label}><span>0{index + 1}</span><strong>{label}</strong><i /></div>)}<small>risk / governance / operations</small></div>;
    case 'clinical':
      return <div className="artifact artifact-clinical" aria-hidden="true"><div className="clinical-pulse"><i /><i /><i /><i /><i /></div><strong>SAFETY FIRST / EVIDENCE NEXT</strong><small>qualified review boundary</small></div>;
    case 'architectural':
      return <div className="artifact artifact-architectural" aria-hidden="true"><div className="plan-room room-one">DATA</div><div className="plan-room room-two">ASSET</div><div className="plan-room room-three">OPS</div><div className="plan-door" /><strong>PROPERTY OPERATING PLAN</strong></div>;
    case 'solarfield':
      return <div className="artifact artifact-solarfield" aria-hidden="true"><div className="solar-sun" /><span className="solar-orbit solar-orbit-one" /><span className="solar-orbit solar-orbit-two" /><strong>PROJECT / PERMIT / GRID</strong><small>OPERATING RISK VISIBLE</small></div>;
    case 'missionbrief':
      return <div className="artifact artifact-missionbrief" aria-hidden="true"><div className="mission-stamp">MISSION<br />ASSURANCE</div><div className="mission-grid"><i /><i /><i /><i /><i /><i /></div><strong>AUTHORIZATION BOUNDARY</strong></div>;
    case 'riskmatrix':
      return <div className="artifact artifact-riskmatrix" aria-hidden="true"><div className="risk-cells">{Array.from({ length: 9 }, (_, index) => <i key={index} />)}</div><strong>EXPOSURE / CAPITAL / TRANSFER</strong><small>DATA BEFORE STRUCTURE</small></div>;
    default:
      return null;
  }
}

// Home page as a mission brief: one narrow document between two release banners, numbered
// paragraphs (situation, mission, tasking, execution) and an end-of-brief authorization block.
export default function HomePage() {
  const readiness = readinessCopy(site.status);
  // Widened so the same page compiles for every vertical, whatever its status literal.
  const locked = (site.status as AgencyStatus) === 'locked';
  const servicePath = `/services/${pseoService.slug}`;
  const briefNo = String(site.number).padStart(2, '0');

  return (
    <div className={`site-shell archetype-${site.design.archetype} brief-shell`} data-site={site.slug}>
      <p className="brief-banner" lang="en"><span>PUBLIC RELEASE</span><span aria-hidden="true">{'//'}</span><span>SHOWCASE BRIEF</span></p>
      <header className="site-header brief-header">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">{briefNo}</span>
          <span><strong>{site.name}</strong><small>{site.thaiName}</small></span>
        </a>
        <nav aria-label="เมนูหลัก"><a href="#offer">ขอบเขต</a><a href="#readiness">ความพร้อม</a><Link href={servicePath}>บริการ</Link></nav>
      </header>

      <main id="main-content" className="brief-main">
        <article className="brief-doc">
          <div id="top" className="brief-head">
            <div className="brief-ref" lang="en"><span>BRIEF NO. {briefNo}</span><span>REV A</span></div>
            <dl className="brief-fields">
              <div><dt>สำหรับใคร</dt><dd>{site.buyer}</dd></div>
              <div><dt>เริ่มจาก</dt><dd>{site.offer}</dd></div>
              <div><dt>สถานะ</dt><dd>{readiness.label}</dd></div>
            </dl>
            <h1><LangText text={site.promise} /></h1>
            <p className="brief-thesis"><LangText text={site.design.thesis} /></p>
            <div className="hero-actions">
              <a className="primary-link" href="#offer">{site.cta}<span className="link-mark" aria-hidden="true" /></a>
              {locked ? <span className="status-badge">ยังไม่เปิดรับงาน</span> : null}
            </div>
            {/* No portfolio link here: the authorization block below holds the page's one link to it (pSEO plan). */}
            {locked ? <p className="locked-note">{site.fit}</p> : null}
            <Link className="pseo-home-link" href={servicePath}>ดู service page <span aria-hidden="true">↗</span></Link>
          </div>

          <figure className="brief-encl">
            <span className="brief-encl-tag" lang="en">ENCL. A</span>
            <Artifact />
            <figcaption className="artifact-caption" lang="en">{site.design.artifactCaption}</figcaption>
          </figure>

          <section className="brief-para" aria-labelledby="brief-situation">
            <span className="brief-num" aria-hidden="true">1.</span>
            <div>
              <p className="brief-tag" lang="en">SITUATION</p>
              <h2 id="brief-situation">โจทย์ที่ต้องทำให้เห็นชัด</h2>
              <p className="brief-body">{site.problem}</p>
            </div>
          </section>

          <section id="offer" className="brief-para" aria-labelledby="brief-mission">
            <span className="brief-num" aria-hidden="true">2.</span>
            <div>
              <p className="brief-tag" lang="en">MISSION</p>
              <h2 id="brief-mission">{site.offer}</h2>
              <p className="brief-body">{site.offerDetail}</p>
            </div>
          </section>

          <section className="brief-para" aria-labelledby="brief-tasking">
            <span className="brief-num" aria-hidden="true">3.</span>
            <div>
              <p className="brief-tag" lang="en">TASKING</p>
              <h2 id="brief-tasking">ขอบเขตตั้งต้น</h2>
              <ol className="brief-tasks">
                {site.scope.map((item, index) => <li key={item}><span aria-hidden="true">3.{String.fromCharCode(97 + index)}</span><strong><LangText text={item} /></strong></li>)}
              </ol>
              <dl className="brief-terms">
                <div><dt>สิ่งที่ต้อง build</dt><dd>{site.asset}</dd></div>
                <div><dt>fit ตอนนี้</dt><dd>{site.fit}</dd></div>
              </dl>
            </div>
          </section>

          <section id="flow" className="brief-para flow-section" aria-labelledby="flow-title">
            <span className="brief-num" aria-hidden="true">4.</span>
            <div>
              <p className="brief-tag" lang="en">EXECUTION</p>
              <h2 id="flow-title">ขั้นตอนทำงาน</h2>
              <FlowDiagram spec={serviceFlow} ariaLabel={`${site.offer}: ${pseoService.workflow.join(' → ')}`} />
            </div>
          </section>

          <section id="readiness" className="brief-auth" aria-labelledby="brief-auth-title">
            <p className="brief-tag" lang="en">5. AUTHORIZATION</p>
            <h2 id="brief-auth-title">สถานะที่พูดได้ตรง ๆ</h2>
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

      <p className="brief-banner brief-banner-end" lang="en"><span>END OF BRIEF</span><span aria-hidden="true">{'//'}</span><span>PUBLIC RELEASE</span></p>
      <footer className="site-footer brief-footer"><span>SE / {site.name}</span><span>ตัวอย่างบริการ · ไม่มีชื่อหรือผลงานลูกค้า</span><SiteLinks /></footer>
    </div>
  );
}
