function sorgula() {
  const id = document.getElementById("kargoId").value;
  const sonuc = document.getElementById("sonuc");

  if (id === "") {
    sonuc.innerText = "Lütfen bir kargo ID giriniz.";
    return;
  }

  if (id == 1) {
    sonuc.innerText = "Kargo durumu: Teslim Edildi";
  } else if (id == 2) {
    sonuc.innerText = "Kargo durumu: Dağıtımda";
  } else if (id == 3) {
    sonuc.innerText = "Kargo durumu: Şubede";
  } else {
    sonuc.innerText = "Bu ID için örnek kayıt bulunamadı.";
  }
}
