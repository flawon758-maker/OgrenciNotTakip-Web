let dersler = JSON.parse(localStorage.getItem("dersler")) || [];

const form = document.getElementById("ders-formu");
const liste = document.getElementById("ders-listesi");
const bosMesaj = document.getElementById("bos-mesaj");
const temaBtn = document.getElementById("tema-btn");

if (localStorage.getItem("tema") === "dark") {
    document.body.classList.add("dark");
    temaBtn.textContent = "☀️ Aydınlık Mod";
}

temaBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    const koyuMu = document.body.classList.contains("dark");
    localStorage.setItem("tema", koyuMu ? "dark" : "light");
    temaBtn.textContent = koyuMu ? "☀️ Aydınlık Mod" : "🌙 Karanlık Mod";
});

function ortalamaHesapla(vize, finalNotu) {
    return (vize * 0.4) + (finalNotu * 0.6);
}

function harfNotuHesapla(ort) {
    if (ort >= 90) return "AA";
    if (ort >= 85) return "BA";
    if (ort >= 80) return "BB";
    if (ort >= 75) return "CB";
    if (ort >= 70) return "CC";
    if (ort >= 65) return "DC";
    if (ort >= 60) return "DD";
    return "FF";
}

function katsayiHesapla(harf) {
    if (harf === "AA") return 4.0;
    if (harf === "BA") return 3.5;
    if (harf === "BB") return 3.0;
    if (harf === "CB") return 2.5;
    if (harf === "CC") return 2.0;
    if (harf === "DC") return 1.5;
    if (harf === "DD") return 1.0;
    return 0.0;
}

function rozetSinifi(harf) {
    if (harf === "FF") return "rozet-kaldi";
    if (harf === "DC" || harf === "DD") return "rozet-sartli";
    return "rozet-gecer";
}

function verileriKaydet() {
    localStorage.setItem("dersler", JSON.stringify(dersler));
}

function ekraniGuncelle() {
    liste.innerHTML = "";
    bosMesaj.style.display = dersler.length === 0 ? "block" : "none";

    let toplamKredi = 0;
    let toplamPuan = 0;

    for (let i = 0; i < dersler.length; i++) {
        const d = dersler[i];
        const ort = ortalamaHesapla(d.vize, d.final);
        const harf = harfNotuHesapla(ort);
        const katsayi = katsayiHesapla(harf);

        toplamKredi += d.kredi;
        toplamPuan += katsayi * d.kredi;

        const satir = document.createElement("tr");
        satir.innerHTML = `
            <td>${d.ad}</td>
            <td>${d.kredi}</td>
            <td>${d.vize}</td>
            <td>${d.final}</td>
            <td>${ort.toFixed(2)}</td>
            <td><span class="rozet ${rozetSinifi(harf)}">${harf}</span></td>
            <td><button class="sil-btn" onclick="dersSil(${i})">Sil</button></td>
        `;
        liste.appendChild(satir);
    }

    const gno = toplamKredi > 0 ? (toplamPuan / toplamKredi) : 0;
    document.getElementById("toplam-ders").textContent = dersler.length;
    document.getElementById("toplam-kredi").textContent = toplamKredi;
    document.getElementById("gno-degeri").textContent = gno.toFixed(2);
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const yeniDers = {
        ad: document.getElementById("ders-ad").value.trim(),
        kredi: parseInt(document.getElementById("ders-kredi").value),
        vize: parseFloat(document.getElementById("ders-vize").value),
        final: parseFloat(document.getElementById("ders-final").value)
    };

    dersler.push(yeniDers);
    verileriKaydet();
    ekraniGuncelle();
    form.reset();
});

function dersSil(index) {
    dersler.splice(index, 1);
    verileriKaydet();
    ekraniGuncelle();
}

ekraniGuncelle();