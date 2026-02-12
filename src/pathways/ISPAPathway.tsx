import { PathwayFlowchart } from "../PathwayFlowchart";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Alert, AlertDescription } from "../ui/alert";
import { AlertCircle } from "lucide-react";

export function ISPAPathway() {
  return (
    <div className="space-y-6">
      {/* Visual Flowchart Diagram */}
      <Card className="border-2 border-cyan-200 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50">
          <CardTitle className="text-xl text-cyan-900">
            Algoritma Tatalaksana ISPA (Flowchart)
          </CardTitle>
          <Alert className="border-blue-300 bg-blue-50 mt-3">
            <AlertCircle className="h-4 w-4 text-blue-600" />
            <AlertDescription className="text-blue-900 text-sm ml-2">
              Panduan untuk klinik universitas dengan keterbatasan alat diagnostik.
              Tatalaksana berdasarkan PPK ISPA dan evidence-based medicine.
            </AlertDescription>
          </Alert>
        </CardHeader>
        <CardContent className="p-8 overflow-x-auto">
          <div className="min-w-[800px]">
            <svg
              viewBox="0 0 800 1400"
              className="w-full"
              style={{ maxWidth: "100%" }}
            >
              {/* Definitions for arrowheads */}
              <defs>
                <marker
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="10"
                  refX="9"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3, 0 6" fill="#334155" />
                </marker>
              </defs>

              {/* Start Node */}
              <ellipse
                cx="400"
                cy="40"
                rx="140"
                ry="38"
                fill="#fecaca"
                stroke="#dc2626"
                strokeWidth="2"
              />
              <text
                x="400"
                y="48"
                textAnchor="middle"
                fontSize="15"
                fontWeight="bold"
                fill="#991b1b"
              >
                Pasien dengan Gejala ISPA
              </text>

              {/* Arrow 1 */}
              <line
                x1="400"
                y1="78"
                x2="400"
                y2="120"
                stroke="#334155"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />

              {/* Decision 1: Red Flags */}
              <path
                d="M 400 120 L 520 180 L 400 240 L 280 180 Z"
                fill="#fed7aa"
                stroke="#ea580c"
                strokeWidth="2"
              />
              <text
                x="400"
                y="180"
                textAnchor="middle"
                fontSize="14"
                fontWeight="bold"
                fill="#7c2d12"
              >
                <tspan x="400" dy="-8">Ada Tanda Bahaya</tspan>
                <tspan x="400" dy="16">(Red Flags)?</tspan>
              </text>

              {/* Yes path to Rujuk */}
              <line
                x1="520"
                y1="180"
                x2="650"
                y2="180"
                stroke="#334155"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
              <text x="560" y="172" fontSize="13" fontWeight="bold" fill="#059669">
                Ya
              </text>

              {/* Rujuk Box */}
              <rect
                x="650"
                y="152"
                width="130"
                height="56"
                rx="5"
                fill="#fecaca"
                stroke="#dc2626"
                strokeWidth="2"
              />
              <text
                x="715"
                y="180"
                textAnchor="middle"
                fontSize="15"
                fontWeight="bold"
                fill="#991b1b"
              >
                <tspan x="715" dy="-5">RUJUK</tspan>
                <tspan x="715" dy="18">SEGERA</tspan>
              </text>

              {/* No path downward */}
              <line
                x1="400"
                y1="240"
                x2="400"
                y2="290"
                stroke="#334155"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
              <text x="410" y="268" fontSize="13" fontWeight="bold" fill="#dc2626">
                Tidak
              </text>

              {/* Decision 2: Diferensiasi */}
              <path
                d="M 400 290 L 560 380 L 400 470 L 240 380 Z"
                fill="#fed7aa"
                stroke="#ea580c"
                strokeWidth="2"
              />
              <text
                x="400"
                y="380"
                textAnchor="middle"
                fontSize="13"
                fontWeight="bold"
                fill="#7c2d12"
              >
                <tspan x="400" dy="-20">Onset Mendadak +</tspan>
                <tspan x="400" dy="16">Demam Tinggi +</tspan>
                <tspan x="400" dy="16">Myalgia Berat?</tspan>
              </text>

              {/* Yes path to Influenza */}
              <line
                x1="240"
                y1="380"
                x2="130"
                y2="380"
                stroke="#334155"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
              <text x="160" y="372" fontSize="13" fontWeight="bold" fill="#059669">
                Ya
              </text>

              {/* Influenza Box */}
              <rect
                x="20"
                y="344"
                width="110"
                height="72"
                rx="5"
                fill="#fed7aa"
                stroke="#ea580c"
                strokeWidth="2"
              />
              <text
                x="75"
                y="380"
                textAnchor="middle"
                fontSize="13"
                fontWeight="bold"
                fill="#7c2d12"
              >
                <tspan x="75" dy="-18">Influenza</tspan>
                <tspan x="75" dy="16">Ringan</tspan>
                <tspan x="75" dy="16" fontSize="11">(Tatalaksana</tspan>
                <tspan x="75" dy="13" fontSize="11">Influenza)</tspan>
              </text>

              {/* No path to Common Cold */}
              <line
                x1="560"
                y1="380"
                x2="670"
                y2="380"
                stroke="#334155"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
              <text x="600" y="372" fontSize="13" fontWeight="bold" fill="#dc2626">
                Tidak
              </text>

              {/* Common Cold Box */}
              <rect
                x="670"
                y="344"
                width="110"
                height="72"
                rx="5"
                fill="#bbf7d0"
                stroke="#16a34a"
                strokeWidth="2"
              />
              <text
                x="725"
                y="380"
                textAnchor="middle"
                fontSize="13"
                fontWeight="bold"
                fill="#166534"
              >
                <tspan x="725" dy="-18">Common</tspan>
                <tspan x="725" dy="16">Cold</tspan>
                <tspan x="725" dy="16" fontSize="11">(Tatalaksana</tspan>
                <tspan x="725" dy="13" fontSize="11">Selesma)</tspan>
              </text>

              {/* Arrows down from both boxes */}
              <line
                x1="75"
                y1="416"
                x2="75"
                y2="480"
                stroke="#334155"
                strokeWidth="2"
              />
              <line
                x1="725"
                y1="416"
                x2="725"
                y2="480"
                stroke="#334155"
                strokeWidth="2"
              />

              {/* Converge to center */}
              <line
                x1="75"
                y1="480"
                x2="400"
                y2="480"
                stroke="#334155"
                strokeWidth="2"
              />
              <line
                x1="725"
                y1="480"
                x2="400"
                y2="480"
                stroke="#334155"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />

              {/* Tatalaksana Box */}
              <rect
                x="280"
                y="510"
                width="240"
                height="85"
                rx="5"
                fill="#ddd6fe"
                stroke="#7c3aed"
                strokeWidth="2"
              />
              <text
                x="400"
                y="547"
                textAnchor="middle"
                fontSize="14"
                fontWeight="bold"
                fill="#5b21b6"
              >
                <tspan x="400" dy="-8">Tatalaksana Spesifik</tspan>
                <tspan x="400" dy="18" fontSize="12">• Farmakologis (lihat detail)</tspan>
                <tspan x="400" dy="15" fontSize="12">• Non-farmakologis</tspan>
                <tspan x="400" dy="15" fontSize="12">• Edukasi pasien</tspan>
              </text>

              {/* Arrow down */}
              <line
                x1="400"
                y1="595"
                x2="400"
                y2="650"
                stroke="#334155"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />

              {/* Monitoring Box */}
              <rect
                x="280"
                y="650"
                width="240"
                height="75"
                rx="5"
                fill="#fef3c7"
                stroke="#f59e0b"
                strokeWidth="2"
              />
              <text
                x="400"
                y="682"
                textAnchor="middle"
                fontSize="14"
                fontWeight="bold"
                fill="#92400e"
              >
                <tspan x="400" dy="-6">Monitoring & Follow-up</tspan>
                <tspan x="400" dy="18" fontSize="12">• Hari 3: Evaluasi respon</tspan>
                <tspan x="400" dy="15" fontSize="12">• Hari 7-10: Harus membaik</tspan>
              </text>

              {/* Arrow down */}
              <line
                x1="400"
                y1="725"
                x2="400"
                y2="780"
                stroke="#334155"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />

              {/* Decision 3: Membaik? */}
              <path
                d="M 400 780 L 520 840 L 400 900 L 280 840 Z"
                fill="#fed7aa"
                stroke="#ea580c"
                strokeWidth="2"
              />
              <text
                x="400"
                y="840"
                textAnchor="middle"
                fontSize="13"
                fontWeight="bold"
                fill="#7c2d12"
              >
                <tspan x="400" dy="-8">Gejala Membaik</tspan>
                <tspan x="400" dy="16">Setelah 7-10 Hari?</tspan>
              </text>

              {/* Yes path to Sembuh */}
              <line
                x1="280"
                y1="840"
                x2="170"
                y2="840"
                stroke="#334155"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
              <text x="210" y="832" fontSize="13" fontWeight="bold" fill="#059669">
                Ya
              </text>

              {/* Sembuh Box */}
              <rect
                x="60"
                y="812"
                width="110"
                height="56"
                rx="5"
                fill="#bbf7d0"
                stroke="#16a34a"
                strokeWidth="2"
              />
              <text
                x="115"
                y="840"
                textAnchor="middle"
                fontSize="14"
                fontWeight="bold"
                fill="#166534"
              >
                <tspan x="115" dy="-5">Sembuh</tspan>
                <tspan x="115" dy="18" fontSize="12">Selesai</tspan>
              </text>

              {/* No path to Evaluasi Ulang */}
              <line
                x1="520"
                y1="840"
                x2="630"
                y2="840"
                stroke="#334155"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />
              <text x="555" y="832" fontSize="13" fontWeight="bold" fill="#dc2626">
                Tidak
              </text>

              {/* Evaluasi Ulang Box */}
              <rect
                x="630"
                y="790"
                width="140"
                height="100"
                rx="5"
                fill="#fecaca"
                stroke="#dc2626"
                strokeWidth="2"
              />
              <text
                x="700"
                y="827"
                textAnchor="middle"
                fontSize="13"
                fontWeight="bold"
                fill="#991b1b"
              >
                <tspan x="700" dy="-10">Evaluasi Ulang</tspan>
                <tspan x="700" dy="16" fontSize="11">• Komplikasi?</tspan>
                <tspan x="700" dy="14" fontSize="11">• Infeksi bakterial</tspan>
                <tspan x="700" dy="13" fontSize="11">  sekunder?</tspan>
                <tspan x="700" dy="14" fontSize="11">• Pertimbangkan</tspan>
                <tspan x="700" dy="13" fontSize="11">  rujuk</tspan>
              </text>

              {/* Arrow from Sembuh down */}
              <line
                x1="115"
                y1="868"
                x2="115"
                y2="1050"
                stroke="#334155"
                strokeWidth="2"
              />
              <line
                x1="115"
                y1="1050"
                x2="400"
                y2="1050"
                stroke="#334155"
                strokeWidth="2"
              />

              {/* Arrow from Evaluasi down */}
              <line
                x1="700"
                y1="890"
                x2="700"
                y2="1050"
                stroke="#334155"
                strokeWidth="2"
              />
              <line
                x1="700"
                y1="1050"
                x2="400"
                y2="1050"
                stroke="#334155"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
              />

              {/* End Node */}
              <ellipse
                cx="400"
                cy="1100"
                rx="100"
                ry="35"
                fill="#e0e7ff"
                stroke="#6366f1"
                strokeWidth="2"
              />
              <text
                x="400"
                y="1108"
                textAnchor="middle"
                fontSize="16"
                fontWeight="bold"
                fill="#3730a3"
              >
                End
              </text>
            </svg>
          </div>
        </CardContent>
      </Card>

      {/* Checklist Section - Like Typhoid */}
      <PathwayFlowchart
        title="ISPA (Common Cold & Influenza Ringan) - Clinical Pathway"
        description="Panduan tatalaksana ISPA untuk klinik universitas berdasarkan PPK ISPA dan evidence-based medicine (WHO 2023, PAPDI 2022)"
        steps={[
          {
            type: "start",
            title: "Pasien dengan Gejala ISPA",
            content:
              "Keluhan pilek, hidung tersumbat, bersin, nyeri tenggorokan, batuk, dengan/tanpa demam ringan",
            time: "Day 0",
          },
          {
            type: "assessment",
            title: "Anamnesis & Pemeriksaan Fisik",
            content: "Evaluasi lengkap untuk menentukan diagnosis dan menyingkirkan red flags",
            time: "0-30 menit",
            criteria: [
              "Anamnesis: Keluhan utama, onset (mendadak/bertahap), durasi gejala",
              "Karakteristik demam: Tinggi demam, pola, durasi (<38°C = common cold, 38-40°C = influenza)",
              "Gejala sistemik: Myalgia (ringan = cold, berat = influenza), fatigue, sakit kepala",
              "Gejala lokal: Pilek, hidung tersumbat, bersin, nyeri tenggorokan, batuk (kering/berdahak)",
              "Riwayat kontak: Pasien ISPA lain, musim flu, vaksinasi influenza",
              "Komorbid: Asma, PPOK, diabetes, penyakit jantung, imunosupresi",
              "Vital signs: Suhu, nadi, RR, TD, SpO2 (jika tersedia)",
              "Pemeriksaan THT: Faring (hiperemis/eksudat), tonsil, hidung (mukosa hiperemis, sekret)",
              "Pemeriksaan thorax: Auskultasi paru (wheezing/ronki → komplikasi)",
              "Status hidrasi: Turgor kulit, membran mukosa, input-output",
            ],
          },
          {
            type: "assessment",
            title: "Skrining Red Flags (Tanda Bahaya)",
            content: "Identifikasi pasien yang memerlukan rujukan segera",
            urgent: true,
            criteria: [
              "Sesak napas / distress pernapasan (RR >24x/menit, retraksi, napas cuping hidung)",
              "Saturasi oksigen <95% (jika ada pulse oximetry)",
              "Demam tinggi >39.5°C atau demam persisten >3 hari",
              "Tanda dehidrasi berat (turgor↓, mata cekung, oliguria)",
              "Perubahan kesadaran / letargi berat / confusion",
              "Komorbid berat tidak terkontrol (PPOK eksaserbasi, asma berat, CHF dekompensasi)",
              "Imunosupresi (HIV, kemoterapi, steroid jangka panjang, diabetes tidak terkontrol)",
              "Gejala tidak membaik atau memburuk setelah 7-10 hari",
            ],
          },
          {
            type: "decision",
            title: "Ada Red Flags?",
            content: "Tentukan apakah pasien memerlukan rujukan",
            branches: [
              {
                label: "Ada Red Flags",
                path: "rujuk",
                description: "RUJUK SEGERA ke fasilitas yang lebih lengkap",
              },
              {
                label: "Tidak Ada Red Flags",
                path: "no-red-flags",
                description: "Lanjutkan tatalaksana di klinik",
              },
            ],
          },
          {
            type: "intervention",
            title: "RUJUKAN - Stabilisasi & Transfer",
            content: "Tindakan sebelum rujuk",
            path: "rujuk",
            urgent: true,
            time: "Segera",
            criteria: [
              "Stabilisasi ABC (Airway, Breathing, Circulation)",
              "Berikan O2 nasal kanul 2-4 L/menit jika SpO2 <95%",
              "Pasang akses IV jika dehidrasi atau tidak bisa minum",
              "Berikan loading cairan NS 500ml (jika tidak ada kontraindikasi)",
              "Antipiretik IV jika demam sangat tinggi: Paracetamol 1g IV drip",
              "Surat rujukan lengkap: Diagnosis, tanda vital, tindakan yang sudah dilakukan",
              "Dampingi pasien selama transfer jika kondisi tidak stabil",
            ],
          },

          // NO RED FLAGS PATH
          {
            type: "decision",
            title: "Diferensiasi: Common Cold vs Influenza",
            content: "Berdasarkan gejala klinis, tentukan diagnosis kerja",
            path: "no-red-flags",
            branches: [
              {
                label: "Common Cold (Selesma)",
                path: "common-cold",
                description: "Onset bertahap, demam ringan/tidak ada, gejala hidung dominan",
              },
              {
                label: "Influenza Ringan",
                path: "influenza",
                description: "Onset mendadak, demam tinggi, myalgia berat, gejala sistemik",
              },
            ],
          },

          // ===== COMMON COLD PATHWAY =====
          {
            type: "intervention",
            title: "Tatalaksana Common Cold - Farmakologis",
            content: "Terapi simtomatis (self-limiting disease, tidak perlu antibiotik)",
            path: "common-cold",
            time: "7-10 hari",
            criteria: [
              "1. ANTIPIRETIK/ANALGESIK (untuk demam & nyeri tenggorokan):",
              "   • Paracetamol 500mg - 3x/hari (setelah makan) - Pilihan utama, maks 4g/hari",
              "   • Ibuprofen 400mg - 3x/hari - Alternatif, hati-hati pada gastritis",
              "",
              "2. DEKONGESTAN (untuk hidung tersumbat):",
              "   • Pseudoephedrine 60mg - 2-3x/hari - Kontraindikasi: hipertensi tidak terkontrol",
              "   • Xylometazoline nasal spray 0.1% - 2-3x/hari - Maksimal 5 hari (risiko rhinitis medikamentosa)",
              "",
              "3. ANTIHISTAMIN (untuk bersin & rhinorrhea):",
              "   • Cetirizine 10mg - 1x/hari (malam) - Generasi 2, tidak/minimal sedasi",
              "   • CTM 4mg - 3x/hari - Generasi 1, menyebabkan kantuk",
              "",
              "4. ANTITUSIF (batuk kering mengganggu):",
              "   • Dextromethorphan 15mg - 3x/hari",
              "   • JANGAN untuk batuk produktif (berdahak)",
              "",
              "5. EKSPEKTORAN (batuk berdahak):",
              "   • Glyceryl Guaiacolate (GG) 100mg - 3x/hari",
              "   • Bromhexine 8mg - 3x/hari",
              "   • Ambroxol 30mg - 3x/hari",
              "",
              "⚠️ TIDAK PERLU ANTIBIOTIK (viral infection) kecuali ada komplikasi bakterial",
            ],
          },
          {
            type: "intervention",
            title: "Tatalaksana Common Cold - Non-Farmakologis",
            content: "Terapi suportif dan edukasi pasien",
            path: "common-cold",
            criteria: [
              "• Istirahat cukup: 7-8 jam tidur/hari, hindari aktivitas berat",
              "• Hidrasi adekuat: 2-3 liter air putih/hari (air hangat lebih baik)",
              "• Kumur air garam hangat: 3-4x/hari untuk nyeri tenggorokan (½ sdt garam dalam 240ml air)",
              "• Humidifier/inhalasi uap: Membantu melonggarkan sekret hidung",
              "• Hindari iritan: Asap rokok, polusi, AC berlebihan",
              "• Cuci tangan sering: Sabun dan air mengalir, terutama sebelum makan",
              "• Etika batuk/bersin: Tutup mulut dengan siku/tisu, bukan tangan",
              "• Vitamin C 500-1000mg/hari: Dapat membantu (evidence terbatas)",
              "• Zinc lozenges: Dalam 24 jam onset dapat mengurangi durasi gejala",
              "• Nutrisi seimbang: Sayur, buah, protein untuk daya tahan tubuh",
            ],
          },
          {
            type: "monitoring",
            title: "Follow-up Common Cold",
            content: "Monitoring respon terapi dan deteksi komplikasi",
            path: "common-cold",
            time: "Hari 3, 7, 10",
            criteria: [
              "Hari ke-3: Evaluasi respon (telepon/telemedicine) - gejala harus mulai membaik",
              "Hari ke-7: Kunjungan ulang jika gejala tidak membaik",
              "Hari ke-10: Seharusnya sembuh total",
              "Kembali SEGERA jika: Demam >3 hari, sesak napas, dahak purulen, nyeri dada",
              "Dokumentasi: SOAP lengkap, edukasi yang diberikan",
            ],
          },

          // ===== INFLUENZA PATHWAY =====
          {
            type: "intervention",
            title: "Tatalaksana Influenza - Antiviral (Jika Tersedia)",
            content: "Oseltamivir paling efektif jika dimulai <48 jam dari onset",
            path: "influenza",
            time: "5 hari",
            criteria: [
              "• Oseltamivir (Tamiflu) 75mg - 2x/hari × 5 hari",
              "  - Paling efektif jika dimulai dalam <48 jam onset gejala",
              "  - Dapat mengurangi durasi gejala ~1 hari dan risiko komplikasi",
              "  - Efek samping: Mual, muntah (berikan dengan makanan)",
              "",
              "⚠️ CATATAN KLINIK UNIVERSITAS:",
              "• Jika oseltamivir TIDAK TERSEDIA → Terapi suportif tetap efektif",
              "• Influenza ringan adalah self-limiting disease",
              "• Fokus pada terapi simtomatis dan monitoring komplikasi",
            ],
          },
          {
            type: "intervention",
            title: "Tatalaksana Influenza - Farmakologis Simtomatis",
            content: "Terapi untuk mengurangi gejala demam dan myalgia",
            path: "influenza",
            criteria: [
              "1. ANTIPIRETIK/ANALGESIK (penting untuk demam tinggi & myalgia):",
              "   • Paracetamol 500-1000mg - 3-4x/hari (maks 4g/hari)",
              "   • Ibuprofen 400-600mg - 3x/hari (lebih baik untuk myalgia)",
              "   • Kombinasi paracetamol + ibuprofen bisa lebih efektif",
              "   ⚠️ HINDARI ASPIRIN pada anak/remaja <18 tahun (risiko Reye syndrome)",
              "",
              "2. DEKONGESTAN, ANTIHISTAMIN, ANTITUSIF:",
              "   • Sama seperti common cold, sesuaikan dengan gejala dominan",
              "",
              "3. PERTIMBANGAN ANTIBIOTIK (HANYA jika komplikasi bakterial):",
              "   Tanda komplikasi bakterial sekunder:",
              "   - Gejala bifasik (membaik lalu memburuk lagi)",
              "   - Demam persisten >3 hari atau kembali setelah membaik",
              "   - Dahak purulen (kuning/hijau kental)",
              "   - Nyeri wajah unilateral (sinusitis) atau otalgia (otitis media)",
              "   Jika ada komplikasi:",
              "   • Amoxicillin 500mg - 3x/hari × 5-7 hari, ATAU",
              "   • Amoxicillin-Clavulanate 625mg - 3x/hari × 5-7 hari",
              "   ⚠️ RUJUK jika curiga pneumonia bakterial",
            ],
          },
          {
            type: "intervention",
            title: "Tatalaksana Influenza - Non-Farmakologis",
            content: "Terapi suportif lebih intensif daripada common cold",
            path: "influenza",
            criteria: [
              "• Bed rest ketat: Istirahat total 3-5 hari pertama (fase akut)",
              "• Hidrasi agresif: 3-4 liter/hari, monitor tanda dehidrasi",
              "• ISOLASI: Hindari kontak dengan orang lain 5-7 hari (terutama 24 jam setelah demam turun)",
              "• Pakai masker: Jika harus berinteraksi dengan orang lain",
              "• Nutrisi adekuat: Makan bergizi meskipun nafsu makan menurun",
              "• Monitor suhu: 2-3x/hari, catat pola demam",
              "• Cuci tangan: Sering dengan sabun",
              "• Vaksinasi influenza: Edukasi pentingnya vaksinasi tahunan untuk pencegahan",
            ],
          },
          {
            type: "monitoring",
            title: "Follow-up Influenza (Lebih Ketat daripada Common Cold)",
            content: "Monitoring ketat untuk deteksi dini komplikasi",
            path: "influenza",
            time: "Hari 3, 5, 7, 14",
            urgent: true,
            criteria: [
              "Hari 1-3: Fase akut - demam tinggi, myalgia berat (telepon daily check)",
              "Hari 3-5: Demam harus mulai turun, gejala sistemik membaik",
              "Hari 5-7: Kunjungan ulang - seharusnya demam sudah turun, fatigue masih bisa ada",
              "Hari 7-14: Recovery phase - gejala respirasi membaik, fatigue bertahap hilang",
              "",
              "KEMBALI SEGERA atau RUJUK jika:",
              "• Sesak napas atau nyeri dada",
              "• Demam >40°C atau tidak turun dengan antipiretik",
              "• Perubahan kesadaran / confusion",
              "• Gejala bifasik (membaik lalu tiba-tiba memburuk) → curiga komplikasi",
              "• Tanda dehidrasi (pusing, oliguria, turgor menurun)",
              "• Tidak bisa makan/minum",
            ],
          },

          // COMMON ENDPOINT
          {
            type: "decision",
            title: "Evaluasi Respon Terapi Hari 7-10",
            content: "Apakah gejala membaik sesuai expected timeline?",
            branches: [
              {
                label: "Membaik - Sembuh",
                path: "recovery",
                description: "Gejala berkurang signifikan atau hilang",
              },
              {
                label: "Tidak Membaik / Memburuk",
                path: "treatment-failure",
                description: "Gejala persisten atau komplikasi",
              },
            ],
          },
          {
            type: "intervention",
            title: "Evaluasi Ulang & Pertimbangkan Komplikasi",
            content: "Investigasi penyebab treatment failure",
            path: "treatment-failure",
            urgent: true,
            criteria: [
              "Pertimbangkan komplikasi bakterial sekunder:",
              "• Sinusitis bakterial akut: Nyeri wajah, discharge purulen persisten >10 hari",
              "• Otitis media akut: Otalgia, discharge telinga",
              "• Bronkitis/Pneumonia bakterial: Batuk produktif purulen, sesak, ronki",
              "",
              "Tindakan:",
              "• Pemeriksaan fisik ulang menyeluruh",
              "• Pertimbangkan foto thorax jika curiga pneumonia",
              "• Mulai antibiotik sesuai komplikasi (lihat kriteria sebelumnya)",
              "• RUJUK jika: Pneumonia, sepsis, gagal napas, kondisi memburuk",
              "• Pertimbangkan diagnosis alternatif jika tidak ada perbaikan",
            ],
          },
          {
            type: "monitoring",
            title: "Recovery & Pencegahan",
            content: "Pemulihan total dan edukasi pencegahan",
            path: "recovery",
            criteria: [
              "• Surat keterangan sehat jika diperlukan (untuk kerja/kuliah)",
              "• Edukasi: Gejala sisa (fatigue post-viral) bisa bertahan 1-2 minggu → normal",
              "• Anjuran vaksinasi influenza tahunan (Oktober-November)",
              "• Hand hygiene: Cuci tangan teratur untuk mencegah transmisi",
              "• Gaya hidup sehat: Tidur cukup, olahraga teratur, nutrisi seimbang",
              "• Hindari crowded places saat musim flu",
              "• Kembali jika gejala muncul lagi atau ada keluhan baru",
            ],
          },
        ]}
      />
    </div>
  );
}