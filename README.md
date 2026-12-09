# Grammatik-Trainer

แอปฝึกไวยากรณ์ภาษาเยอรมัน A1–C1 สำหรับผู้เรียนชาวไทย (คำอธิบายภาษาไทยและภาษาเยอรมัน)

- `index.html` คือแอปทั้งหมด (เปิดที่ https://xzodustt.github.io/grammatik-trainer/)
- `manifest.webmanifest` และไฟล์ไอคอน ใช้สำหรับ "เพิ่มไปยังหน้าจอโฮม"
- `src/` คือไฟล์ต้นฉบับ: เนื้อหาแต่ละระดับอยู่ใน `a1.js` … `c1.js` แล้วสร้าง `index.html` ด้วย `python3 src/build.py`
- `google-sheet/Code.gs` คือสคริปต์สำหรับ Google Sheet ที่รับคะแนนของนักเรียน (ใส่ URL ของ Web app ไว้ที่ `SHEET_URL` ใน `src/app.js`)
