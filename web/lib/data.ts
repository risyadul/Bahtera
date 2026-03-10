// lib/data.ts
import type { Visi } from '@/types'

export const visiData: Visi[] = [
    {
        id: 1,
        tabLabel: 'Visi 1 — Kompas',
        tag: 'Visi 1 — Kompas Utama',
        title: 'Ibadah Terpanjang untuk Meraih Ridha Allah dan Surga-Nya',
        fokus: 'Dimensi Spiritual',
        dimensi: 'Kompas Utama / Arah Bahtera',
        quote: 'Menjadikan pernikahan sebagai ibadah terpanjang. Setiap keputusan, setiap konflik, setiap kebahagiaan — diarahkan oleh satu kompas utama.',
        accentColor: 'text-gold',
        borderColor: 'border-gold',
        misi: [
            {
                id: 'v1m1',
                symbol: '✦',
                title: 'Rujukan Utama',
                description: 'Menjadikan Al-Qur\'an dan Sunnah sebagai landasan dan penengah mutlak dalam setiap pengambilan keputusan.',
            },
            {
                id: 'v1m2',
                symbol: '◉',
                title: 'Edukasi Berkelanjutan',
                description: 'Berkomitmen untuk terus belajar ilmu agama dan berusaha keras mengamalkannya bersama di dalam rumah.',
            },
            {
                id: 'v1m3',
                symbol: '◈',
                title: 'Sistem Proteksi',
                description: 'Saling mengingatkan dan menguatkan satu sama lain dengan cara yang santun, menyadari bahwa iman bersifat dinamis (bisa naik dan turun).',
            },
            {
                id: 'v1m4',
                symbol: '◆',
                title: 'Bahan Bakar Bersih',
                description: 'Menjaga kesucian rumah tangga dengan memastikan setiap rezeki yang masuk adalah harta yang halal dan membawa berkah.',
            },
        ],
    },
    {
        id: 2,
        tabLabel: 'Visi 2 — Kabin',
        tag: 'Visi 2 — Kabin Bahtera',
        title: 'Membangun Keluarga Sakinah, Mawaddah, wa Rahmah',
        fokus: 'Dimensi Emosional',
        dimensi: 'Kondisi Internal Kabin Bahtera',
        quote: 'Kabin adalah tempat pulang. Di sinilah kita menemukan ketenangan, kehangatan, dan kasih sayang yang dirawat setiap hari — bukan diasumsi.',
        accentColor: 'text-foam',
        borderColor: 'border-foam',
        misi: [
            { id: 'v2m1', symbol: '⌂', title: 'Ruang Aman (Safe Haven)', description: 'Menjadikan rumah sebagai tempat yang menenangkan—di mana setiap anggota keluarga merasa diterima seutuhnya dan beban mentalnya berkurang setelah pulang.' },
            { id: 'v2m2', symbol: '◎', title: 'Fondasi Kepercayaan', description: 'Membangun budaya kejujuran dan keterbukaan total sebagai dasar interaksi sehari-hari.' },
            { id: 'v2m3', symbol: '♡', title: 'Perawatan Romantisme', description: 'Menjaga kehangatan ketertarikan melalui perhatian-perhatian kecil, sapaan yang mesra, dan meluangkan waktu khusus (quality time) bersama.' },
            { id: 'v2m4', symbol: '◈', title: 'Manajemen Konflik', description: 'Menyelesaikan setiap perselisihan dengan kepala dingin, musyawarah, dan komunikasi yang jujur tanpa memendam masalah (silent treatment).' },
            { id: 'v2m5', symbol: '↺', title: 'Evaluasi Berkala (Retrospective)', description: 'Membangun kebiasaan evaluasi rutin bersama sebagai sarana saling mengoreksi, mengapresiasi, dan memperbaiki diri dengan landasan kasih sayang.' },
            { id: 'v2m6', symbol: '◆', title: 'Benteng Privasi', description: 'Berkomitmen penuh untuk menjaga marwah keluarga dengan tidak mengumbar masalah rumah tangga atau aib pasangan kepada pihak luar yang tidak berkepentingan.' },
        ],
    },
    {
        id: 3,
        tabLabel: 'Visi 3 — Mesin',
        tag: 'Visi 3 — Mesin Bahtera',
        title: 'Menjadi Support System untuk Visi Hidup Pribadi',
        fokus: 'Dimensi Pertumbuhan Individu',
        dimensi: 'Mesin Penggerak Potensi',
        quote: 'Pernikahan sejati bukan memadamkan api ambisi individu — melainkan menyalakan api itu lebih besar. Kita tumbuh bersama, bukan saling mengikis.',
        accentColor: 'text-coral',
        borderColor: 'border-coral',
        misi: [
            { id: 'v3m1', symbol: '◉', title: 'Teman Diskusi Kritis', description: 'Menjadi pendengar sekaligus rekan diskusi yang jujur, logis, dan suportif terhadap rencana atau ambisi pribadi pasangan.' },
            { id: 'v3m2', symbol: '◈', title: 'Sinergi Aksi', description: 'Ikut mengambil peran aktif dalam mendukung tercapainya visi pribadi pasangan, selama masih dalam batas kemampuan.' },
            { id: 'v3m3', symbol: '◆', title: 'Filter Prioritas', description: 'Menggunakan Visi Keluarga (Visi 1 & 2) sebagai kompas penentu—untuk menilai apakah sebuah ambisi pribadi akan membawa kemajuan (traksi) bagi keluarga, atau justru menjadi gangguan (distraksi).' },
            { id: 'v3m4', symbol: '↺', title: 'Adaptabilitas', description: 'Siap mengevaluasi dan menyesuaikan kembali visi-misi keluarga secara berkala agar tetap relevan dengan perubahan dinamika kehidupan di masa depan.' },
        ],
    },
]
