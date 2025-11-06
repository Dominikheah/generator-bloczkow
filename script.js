    const ilosc = document.getElementById("ilosc")
    const szerokosc = document.getElementById("szerokosc")
    const wysokosc = document.getElementById("wysokosc")
    const color = document.getElementById("color")
    const odstep = document.getElementById("odstep")

    const blok = document.getElementById("blok")
    
    const przycisk = document.getElementById("przycisk")
    const prawo = document.getElementById("prawo")



    przycisk.addEventListener("click", () => {
    for (let i = 0; i < ilosc.value; i++) {
      let item = document.createElement("div")
      item.style.width = szerokosc.value + "px"
      item.style.height = wysokosc.value + "px"
      item.style.backgroundColor = color.value
      item.style.margin = odstep.value + "px"
      item.style.display = "inline-block"

      blok.appendChild(item)
    }
  })
