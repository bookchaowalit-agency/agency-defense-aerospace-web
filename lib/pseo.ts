export type PseoService = Readonly<{
  kind: 'service';
  slug: string;
  name: string;
  title: string;
  description: string;
  intent: string;
  buyer: string;
  context: string;
  workflow: readonly string[];
  deliverables: readonly string[];
  evidence: readonly string[];
  readiness: string;
  agencySlug: string;
  agencyName: string;
  agencyThaiName: string;
  agencyStatus: 'incubating' | 'target' | 'locked';
  agencyStage: string;
}>;

export const pseoService: PseoService = {
  "kind": "service",
  "slug": "critical-systems-assurance-map",
  "name": "แผนที่เงื่อนไขของระบบสำคัญ (แผนในอนาคต)",
  "title": "แผนที่เงื่อนไขก่อนเริ่มระบบสำคัญ ด้านกลาโหมและอวกาศ",
  "description": "รวมเรื่องการอนุญาต ความปลอดภัย และหลักฐานที่ต้องมีไว้ในแผนเดียว ทำเฉพาะภายใต้ข้อกำหนดที่อนุญาต",
  "intent": "ต้องการรู้ว่าระบบสำคัญต้องผ่านการอนุญาตและข้อกำหนดความปลอดภัยอะไร ก่อนเริ่มงาน",
  "buyer": "หน่วยงานรัฐ ผู้ดูแลระบบสำคัญ และธุรกิจการบินและอวกาศ",
  "context": "เป็นบริการที่วางแผนไว้ในอนาคต ยังไม่มีงานจัดหาอาวุธ ภารกิจลับ หรือการเข้าถึงระบบโดยไม่ได้รับอนุญาต",
  "workflow": [
    "ยืนยันว่าจะดูระบบไหน ภารกิจใด และใครอนุญาต",
    "เขียนว่าต้องพิสูจน์อะไร ต้องพึ่งอะไร และมีหลักฐานอะไร",
    "กำหนดขอบเขตเรื่องความปลอดภัย การส่งออก และผู้จำหน่าย",
    "ส่งชุดเอกสารให้เจ้าของระบบและพันธมิตรที่ได้รับอนุญาตตรวจ"
  ],
  "deliverables": [
    "ขอบเขตของระบบและภารกิจ",
    "ทะเบียนข้อที่ต้องพิสูจน์และหลักฐาน",
    "รายการคำถามเรื่องความปลอดภัย การส่งออก และการอนุญาต",
    "แผนส่งต่องานให้ผู้ที่ได้รับอนุญาต"
  ],
  "evidence": [
    "ไม่อ้างว่ามีสิทธิ์เข้าถึงข้อมูลลับ มีสัญญากับกลาโหม มีผลภารกิจ หรือได้รับการรับรองว่าผ่านข้อกำหนด",
    "ไม่รับข้อมูลลับหรือรายละเอียดเทคนิคที่จำกัดการส่งออกผ่านเว็บสาธารณะ",
    "งานจริงต้องได้รับอนุญาตและมีผู้เชี่ยวชาญเฉพาะทาง"
  ],
  "readiness": "ก่อนเปิดรับงาน ต้องมีผู้นำด้านระบบสำคัญ ผู้ตรวจด้านการอนุญาตและความปลอดภัย ขอบเขตข้อมูลและการส่งออก และการอนุมัติจากพันธมิตร",
  "agencySlug": "defense-aerospace",
  "agencyName": "Defense & Aerospace",
  "agencyThaiName": "กลาโหมและอวกาศ",
  "agencyStatus": "locked",
  "agencyStage": "P3"
};
