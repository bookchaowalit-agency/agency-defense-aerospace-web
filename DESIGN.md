# Defense & Aerospace — Mission assurance brief

## Visual authority

เว็บนี้เป็น public showcase แบบ static สำหรับ Defense & Aerospace และใช้ visual world เฉพาะของ vertical นี้: slate / olive / authorization red

## First viewport

หน้าแรกเริ่มด้วย promise ที่อธิบายการตัดสินใจที่ช่วยได้ ต่อด้วย thesis, working artifact, buyer/offer/status signal และ CTA ไปยัง scope ที่มีจริง

## Signature artifact

Future capability preview — no weapons procurement or unauthorized mission work.

Artifact ใช้ geometry ที่อธิบายภาษาของ vertical นี้และทำหน้าที่เป็น evidence loom: buyer → problem → offer → readiness

## Boundaries

สถานะ commercial คือ locked / P3; URL นี้เป็น showcase เท่านั้น ไม่ใช่หลักฐานว่ามีลูกค้า agency, ไม่รับข้อมูลลูกค้า, ไม่ใช่คำแนะนำ regulated และไม่เปลี่ยนงาน freelance/client เดิมให้เป็น agency traction

## Quality floor

ใช้ design floor 1.0.0 ตาม [ADR-0007](https://github.com/bookchaowalit/architecture-docs/blob/main/docs/architecture/decisions/ADR-0007-central-design-floor-and-tokens.md) (WCAG 2.2 AA): Noto Sans Thai/Noto Serif Thai, ข้อความไทยไม่ใช้ letter-spacing ติดลบ, line-height ของ body ไทย ≥ 1.6 และ heading ≥ 1.3, visible focus, skip link, target ≥ 24px, ไม่มี horizontal scroll ที่ 320/375/390/768/1440 และ reduced-motion ตรวจด้วย `design-floor.json` + `check.mjs` ส่วนแถวที่ต้องตรวจด้วยคนต้อง sign off ใน ux-review

Content policy ยังอยู่ที่นี่ ไม่ได้อยู่ใน floor: ห้ามเติม client claims, testimonials, pricing, credentials, lead form หรือ backend โดยไม่มี approval และ evidence

## Tokens

Vendored `app/design-floor/tokens.css` (header `css-vars` 1.0.0, แก้ไม่ได้) ค่าของ visual world นี้อยู่ใน `app/app-theme.css`:

| Token | ค่า | หมายเหตุ |
|---|---|---|
| `--color-bg` | `#1b2521` | พื้นหลัง (`--bg`) |
| `--color-surface` | `#27352d` | panel (`--panel`) |
| `--color-fg` | `#edf0df` | ตัวอักษรหลัก (`--ink`) 13.6:1 บนพื้นหลัง |
| `--color-fg-muted` | `#b1b9a9` | ตัวอักษรรอง (`--muted`) 7.79:1 บนพื้นหลัง, 6.36:1 บน panel |
| `--color-accent` | `#d36c5d` | สีเน้น (`--accent`) |
| `--color-accent-fg` | `#1b2521` | ตัวอักษรบนพื้นสีเน้น 4.56:1 (ยังไม่มีหน้าไหนใช้) |
| `--color-border` | `#4e5d51` | เส้น (`--line`) |
| `--color-focus` | `#d36c5d` | focus ring และเส้น 4.56:1 บนพื้นหลัง (เกณฑ์ ≥ 3:1) |
| `--font-sans` / `--font-serif` | Noto Sans Thai / Noto Serif Thai ผ่าน `next/font/local` | |
| `--font-mono` | SFMono / Consolas / Liberation Mono / monospace ของระบบ แล้วต่อด้วย Noto Sans Thai | ตัวไทยในป้าย mono ใช้ Noto เมื่อ monospace ของระบบไม่มีตัวไทย ซึ่งเป็นกรณีปกติ |

`--accent-text` `#da8477` (สีเน้นเมื่อใช้เป็นตัวอักษร) 5.66:1 บนพื้นหลัง, 4.62:1 บน panel

Dark mode: ไม่มี (visual world นี้มีธีมเดียว) Waivers: ไม่มี

## Page structure

หน้าแรกเป็น mission brief: เอกสารคอลัมน์แคบกลางจอ มีแถบสีแดงบนและล่าง (`SHOWCASE BRIEF`, `END OF BRIEF`) (`app/page.tsx`, สไตล์ใน `app/structure.css`)

- หัวเอกสาร: `BRIEF NO.` แล้วช่อง memo สำหรับใคร (buyer) / เริ่มจาก (offer) / สถานะ (readiness label) ต่อด้วย promise (h1), thesis, CTA และลิงก์ service page
- `ENCL. A`: artifact ของหน้าแรกเป็นเอกสารแนบพร้อม caption
- ย่อหน้าเลขข้อ: 1. SITUATION (problem), 2. MISSION (`#offer`: offer + offerDetail), 3. TASKING (scope เป็นข้อย่อย 3.a–3.d, asset และ fit เป็นเงื่อนไข), 4. EXECUTION (`#flow`: FlowDiagram)
- 5. AUTHORIZATION (`#readiness`): กล่องท้ายเอกสาร มี readiness note, ลิงก์ portfolio และเส้นลงนามตกแต่ง
- Footer อยู่ใต้แถบ `END OF BRIEF`

## Identity (รอบ 2, 2026-12-11)

ไฟล์ `app/identity.css` (โหลดท้ายสุด) และ `components/identity.tsx`

- โลโก้ (หน้าแรกเท่านั้น; service pages คงตราเลขเดิม): mission stamp — แพตช์ขอบตัดมุม มีปีกเดลตาไต่ตามวงโคจรและมุมวงเล็บ (SVG)
- บรีฟกว้างขึ้นจาก 880 เป็น 1040px มีเส้นขอบซ้าย (margin rail) ให้คอลัมน์ไม่ดูแคบ
- เมนู: รหัสในวงเล็บเหลี่ยม `[ ขอบเขต ]`; ปุ่มหลักคงแบบเดิม (ลิงก์ขีดเส้นใต้ ตัว sans)
- หัวข้อ section: เลขย่อหน้าเป็นแท็บลูกศรแดงอิฐ, ป้าย SITUATION/MISSION… เป็นแถบกลับสี, h2 มีเส้นประใต้
- ENCL. A: mission plot — วงระยะ เข็มทิศ เส้นทางไต่ระดับผ่าน waypoint ที่ตั้งชื่อตาม scope และกรอบเส้นประ AUTHORIZATION BOUNDARY กับตรา MISSION ASSURANCE; ไม่มีสถานที่หรือระบบจริง (`aria-hidden`)
