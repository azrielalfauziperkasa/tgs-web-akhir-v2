const anggota = [
  {
    nama: "Azriel", inisial: "AZ", warna: "#2563eb", foto: "images/WhatsApp Image 2026-12-26 at 05.30.35.jpeg",
    peran: "Crew #01",
    bio: "Pagi cerah minum air kelapa, Duduk santai sambil bawa pensil. Kalau hidup ingin selalu bahagia, Cukup berteman akrab bersama Azriel.",
    igUser: "@azriel_az15",
    igUrl: "https://www.instagram.com/azriel_az15?evlk=MTNrbDNkeTE1eXo0dw==",
    ttUser: "@cihuyyyy820",
    ttUrl: "https://www.tiktok.com/@cihuyyyy820?_r=1&_t=ZS-9CX40sFWt8P"
  },
  {
    nama: "Danur", inisial: "DN", warna: "#ea580c", foto: "images/WhatsApp Image 2026-12-26 at 05.29.40.jpeg",
    peran: "Crew #02",
    bio: "Pergi ke pasar membeli tahu, Jangan lupa sekalian beli sayur. Kalau hatimu sedang terasa rindu, Ayo langsung main ke rumah Danur.",
    igUser: "@danurhmnr",
    igUrl: "https://www.instagram.com/danurhmnr?avpt=MTh4cTA3ZWpvemZkbA==",
    ttUser: "@kfccfcmcd",
    ttUrl: "https://www.tiktok.com/@kfccfcmcd?_r=1&_t=ZS-9CX3mjQ0YfU"
  },
  {
    nama: "Bagas", inisial: "BG", warna: "#15803d", foto: "images/WhatsApp Image 2026-12-26 at 05.31.09.jpeg",
    peran: "Crew #03",
    bio: "Sore-sore minum es kelapa muda, Sambil makan rujak buah nanas. Jangan pernah merasa takut mencoba, Semangat terus bersama si Bagas.",
    igUser: "@sanddriano",
    igUrl: "https://www.instagram.com/sanddriano?cnvx=ejE5eHFxcDJkNHpt",
    ttUser: "@bagaspvtra",
    ttUrl: "https://www.tiktok.com/@bagaspvtra?_r=1&_t=ZS-9CX3jpqCSYf"
  },
  {
    nama: "Arthur", inisial: "AR", warna: "#db2777", foto: "images/WhatsApp Image 2026-12-26 at 05.28.48.jpeg",
    peran: "Crew #04",
    bio: "Burung terbang tinggi di udara, Hinggap sebentar di pinggir sumur. Biar makin seru acara kita, Jangan lupa ajak juga si Arthur.",
    igUser: "@dausss_06",
    igUrl: "https://www.instagram.com/dausss_06?dmpr=dzVycDZrY3dtdnZh",
    ttUser: "@khuturrr_",
    ttUrl: "https://www.tiktok.com/@khuturrr_?_r=1&_t=ZS-9CX3i19P8ia"
  },
  {
    nama: "Alfi", inisial: "AL", warna: "#7e22ce", foto: "images/WhatsApp Image 2026-12-26 at 05.29.20.jpeg",
    peran: "Crew #05",
    bio: "Hujan turun membasahi kota, Enaknya ngopi di warung yang rapi. Banyak teman bikin hati gembira, Apalagi kalau nongkrong bareng Alfi.",
    igUser: "@piiallp_ii",
    igUrl: "https://www.instagram.com/piiallp_ii?evlk=MXdoYXVyd2QxZGJ1eQ==",
    ttUser: "@vilarty",
    ttUrl: "https://www.tiktok.com/@vilarty?_r=1&_t=ZS-9CX3dpQUUXE"
  },
  {
    nama: "Nicky", inisial: "NK", warna: "#0e7490", foto: "images/WhatsApp Image 2026-12-26 at 05.30.13.jpeg",
    peran: "Crew #06",
    bio: "Berjalan santai menyusuri taman, Sambil melangkahkan kedua kaki. Senangnya punya banyak teman, Paling asyik kalau ditemani Nicky.",
    igUser: "@nickyabynn",
    igUrl: "https://www.instagram.com/nickyabynn?gwpx=MWlsbDNua3hobXdzNg==",
    ttUser: "@nickyyy2_",
    ttUrl: "https://www.tiktok.com/@nickyyy2_?_r=1&_t=ZS-9CX3fxodhbg"
  }
];

const $ = (id) => document.getElementById(id);
const isiAvatar = (m) => m.foto ? `<img src="${m.foto}" alt="${m.nama}">` : m.inisial;

// Render semua kartu anggota
$("listAnggota").innerHTML = anggota.map((m, i) => `
  <article class="kartu box" onclick="bukaModal(${i})">
    <div class="pass-top" style="background:${m.warna}">
      <span class="hole"></span>
      <span class="pass-no">PASS #0${i + 1}</span>
    </div>
    <div class="pass-body">
      <div class="avatar" style="background:${m.warna}">${isiAvatar(m)}</div>
      <h3>${m.nama}</h3>
      <p class="peran">${m.peran}</p>
      <p class="bio">${m.bio}</p>
      <div class="mini-links" onclick="event.stopPropagation()">
        <a href="${m.igUrl}" target="_blank" rel="noopener noreferrer">IG ${m.igUser}</a>
        <a href="${m.ttUrl}" target="_blank" rel="noopener noreferrer">TT ${m.ttUser}</a>
      </div>
    </div>
  </article>
`).join("");

// Fungsi popup detail
const modal = $("modal");

function bukaModal(i) {
  const m = anggota[i];
  $("mTop").style.background = m.warna;
  $("mNo").textContent = `PASS #0${i + 1}`;
  $("mAvatar").style.background = m.warna;
  $("mAvatar").innerHTML = isiAvatar(m);
  $("mNama").textContent = m.nama;
  $("mPeran").textContent = m.peran;
  $("mBio").textContent = m.bio;
  $("mIg").textContent = `IG ${m.igUser}`;
  $("mIg").href = m.igUrl;
  $("mTt").textContent = `TT ${m.ttUser}`;
  $("mTt").href = m.ttUrl;
  modal.style.display = "flex";
}

const tutupModal = () => (modal.style.display = "none");
$("btnTutup").onclick = tutupModal;
modal.onclick = (e) => { if (e.target === modal) tutupModal(); };
document.onkeydown = (e) => { if (e.key === "Escape") tutupModal(); };

// Tombol Acak Pass & Mode Gelap
$("btnAcak").onclick = () => bukaModal(Math.floor(Math.random() * anggota.length));
$("btnTema").onclick = (e) => {
  document.body.classList.toggle("dark");
  e.target.textContent = document.body.classList.contains("dark") ? "Terang" : "Gelap";
};