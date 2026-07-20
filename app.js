let islemler = JSON.parse(localStorage.getItem("islemler")) || []
let aktifFiltre = "hepsi"

const form = document.getElementById("islemForm")
const aciklamaInput = document.getElementById("aciklama")
const tutarInput = document.getElementById("tutar")
const turSelect = document.getElementById("tur")
const kategoriSelect = document.getElementById("kategori")
const tarihInput = document.getElementById("tarih")
const islemListesi = document.getElementById("islemListesi")
const toplamGelirEl = document.getElementById("toplamGelir")
const toplamGiderEl = document.getElementById("toplamGider")
const bakiyeEl = document.getElementById("bakiye")

tarihInput.value = new Date().toISOString().split("T")[0]

function render() {
  islemListesi.innerHTML = ""

  const filtrelenmis = aktifFiltre === "hepsi"
    ? islemler
    : islemler.filter(i => i.tur === aktifFiltre)

  if (filtrelenmis.length === 0) {
    islemListesi.innerHTML = '<li class="bos-mesaj">Henüz işlem yok</li>'
  }

  filtrelenmis.forEach((islem) => {
    const gercekIndex = islemler.indexOf(islem)

    const li = document.createElement("li")
    li.classList.add("islem-item")

    li.innerHTML = `
      <div class="islem-sol">
        <span class="islem-aciklama">${islem.aciklama}</span>
        <div class="islem-alt">
          <span class="kategori-badge">${islem.kategori}</span>
          <span class="islem-tarih">${islem.tarih}</span>
        </div>
      </div>
      <div class="islem-sag">
        <span class="islem-tutar ${islem.tur}">
          ${islem.tur === "gelir" ? "+" : "-"}₺${islem.tutar}
        </span>
        <button class="sil-btn" onclick="sil(${gercekIndex})">✕</button>
      </div>
    `

    islemListesi.appendChild(li)
  })

  const toplamGelir = islemler
    .filter(i => i.tur === "gelir")
    .reduce((acc, i) => acc + i.tutar, 0)

  const toplamGider = islemler
    .filter(i => i.tur === "gider")
    .reduce((acc, i) => acc + i.tutar, 0)

  const bakiye = toplamGelir - toplamGider

  toplamGelirEl.textContent = "₺" + toplamGelir
  toplamGiderEl.textContent = "₺" + toplamGider
  bakiyeEl.textContent = "₺" + bakiye
}

form.addEventListener("submit", (e) => {
  e.preventDefault()

  const yeniIslem = {
    aciklama: aciklamaInput.value,
    tutar: Number(tutarInput.value),
    tur: turSelect.value,
    kategori: kategoriSelect.value,
    tarih: tarihInput.value
  }

  islemler.push(yeniIslem)
  localStorage.setItem("islemler", JSON.stringify(islemler))
  render()

  aciklamaInput.value = ""
  tutarInput.value = ""
  tarihInput.value = new Date().toISOString().split("T")[0]
})

function sil(index) {
  const onay = confirm("Bu işlemi silmek istediğine emin misin?")
  if (!onay) return

  islemler.splice(index, 1)
  localStorage.setItem("islemler", JSON.stringify(islemler))
  render()
}

function filtrele(tur) {
  aktifFiltre = tur

  document.querySelectorAll(".filtre-btn").forEach(btn => {
    btn.classList.remove("aktif")
  })
  event.target.classList.add("aktif")

  render()
}

render()