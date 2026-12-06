
function mulaiBelajar() {
    document.getElementById("materi").scrollIntoView({
        behavior: "smooth"
    });
}

function tampilkanMateri(judul, isi, pesan) {
    const area = document.getElementById("areaMateri");

    area.innerHTML = `
        <h2>${judul}</h2>
        ${isi}
        <div style="
            background:#e5f4e9;
            padding:15px;
            border-radius:12px;
            margin-top:20px;
        ">
            <strong>Pesan penting:</strong>
            <p>${pesan}</p>
        </div>
    `;

    area.scrollIntoView({ behavior: "smooth" });
}

function materiRokok() {
    tampilkanMateri(
        "🚭 Mengenal Bahaya Rokok",
        `
        <h3>1. Apa itu rokok?</h3>
        <p>Rokok merupakan produk yang mengandung tembakau dan dibakar untuk menghasilkan asap. Asap rokok memiliki zat berbahaya yang dapat mengganggu kesehatan.</p>

        <h3>2. Bahaya rokok bagi tubuh</h3>
        <ul>
            <li>Mengganggu kesehatan paru-paru.</li>
            <li>Mengganggu pernapasan.</li>
            <li>Meningkatkan risiko penyakit jantung.</li>
            <li>Dapat menyebabkan ketergantungan.</li>
        </ul>

        <h3>3. Bahaya asap rokok bagi orang lain</h3>
        <p>Orang yang menghirup asap rokok juga dapat terkena dampak buruknya, meskipun tidak merokok.</p>
        `,
        "Jauhi rokok dan hindari asap rokok. Sayangi tubuhmu dengan menjaga kesehatan!"
    );
}

function materiNarkoba() {
    tampilkanMateri(
        "⛔ Mengenal Bahaya Narkoba",
        `
        <h3>1. Apa itu narkoba?</h3>
        <p>Narkoba adalah singkatan dari narkotika, psikotropika, dan bahan adiktif lainnya. Zat-zat ini dapat memengaruhi kerja otak dan tubuh. Penggunaannya harus sesuai aturan medis dan tidak boleh disalahgunakan.</p>

        <h3>2. Bahaya penyalahgunaan narkoba</h3>
        <ul>
            <li>Dapat merusak kesehatan tubuh.</li>
            <li>Mengganggu kerja otak.</li>
            <li>Mengganggu kegiatan belajar.</li>
            <li>Dapat menyebabkan ketergantungan.</li>
        </ul>

        <h3>3. Cara menghindarinya</h3>
        <ul>
            <li>Berani menolak ajakan mencoba narkoba.</li>
            <li>Memilih pergaulan yang baik.</li>
            <li>Mengikuti kegiatan positif.</li>
            <li>Bercerita kepada orang tua atau guru jika menghadapi situasi berbahaya.</li>
        </ul>
        `,
        "Katakan tidak pada penyalahgunaan narkoba. Pilih kegiatan positif dan masa depan yang sehat!"
    );
}

// DATA PERTANYAAN KUIS
const pertanyaan = [
    {
        soal: "Zat dalam rokok yang dapat menyebabkan ketergantungan adalah ...",
        pilihan: ["Vitamin", "Nikotin", "Protein"],
        jawaban: "Nikotin"
    },
    {
        soal: "Organ tubuh yang sangat terganggu akibat asap rokok adalah ...",
        pilihan: ["Paru-paru", "Rambut", "Kuku"],
        jawaban: "Paru-paru"
    },
    {
        soal: "Apa dampak penyalahgunaan narkoba?",
        pilihan: [
            "Tubuh semakin sehat",
            "Meningkatkan prestasi",
            "Merusak kesehatan"
        ],
        jawaban: "Merusak kesehatan"
    },
    {
        soal: "Apa yang harus dilakukan jika diajak mencoba narkoba?",
        pilihan: [
            "Menerima ajakan",
            "Menolak dan melapor kepada orang dewasa tepercaya",
            "Mengajak teman lain"
        ],
        jawaban: "Menolak dan melapor kepada orang dewasa tepercaya"
    },
    {
        soal: "Bagaimana cara menjaga tubuh tetap sehat?",
        pilihan: [
            "Menjauhi rokok dan narkoba",
            "Mencoba rokok",
            "Menggunakan narkoba"
        ],
        jawaban: "Menjauhi rokok dan narkoba"
    }
];

let nomorSoal = 0;
let nilai = 0;

function mulaiKuis() {
    nomorSoal = 0;
    nilai = 0;
    tampilkanSoal();
    document.getElementById("kuis").scrollIntoView({
        behavior: "smooth"
    });
}

function tampilkanSoal() {
    const area = document.getElementById("areaKuis");
    const data = pertanyaan[nomorSoal];

    area.innerHTML = `
        <h3>Soal ${nomorSoal + 1} dari ${pertanyaan.length}</h3>
        <p style="margin-bottom:20px;">${data.soal}</p>

        ${data.pilihan.map((pilihan, index) => `
            <button class="pilihan"
                onclick="periksaJawaban(${index})">
                ${String.fromCharCode(65 + index)}. ${pilihan}
            </button>
        `).join("")}
    `;
}

function periksaJawaban(index) {
    const data = pertanyaan[nomorSoal];

    if (data.pilihan[index] === data.jawaban) {
        nilai++;
        alert("Benar! Hebat sekali!");
    } else {
        alert("Jawaban belum tepat. Tetap semangat belajar!");
    }

    nomorSoal++;

    if (nomorSoal < pertanyaan.length) {
        tampilkanSoal();
    } else {
        tampilkanHasil();
    }
}

function tampilkanHasil() {
    const skor = Math.round(
        (nilai / pertanyaan.length) * 100
    );

    document.getElementById("areaKuis").innerHTML = `
        <h3>🎉 Kuis Selesai!</h3>
        <p>Jawaban benar: ${nilai} dari ${pertanyaan.length}</p>
        <h2 style="color:#176b45;">Nilai: ${skor}</h2>
        <p>
            ${
                skor >= 80
                ? "Hebat! Kamu sudah memahami materi."
                : "Tetap semangat! Pelajari kembali materinya, ya."
            }
        </p>
        <button onclick="mulaiKuis()">Ulangi Kuis</button>
    `;
}
