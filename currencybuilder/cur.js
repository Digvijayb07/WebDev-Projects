const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";


const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const btn = document.querySelector("button")
const dropdowns = document.querySelectorAll(".dropdown select")

for (const select of dropdowns) {
  for (currcode in countryList) {
    let newopt = document.createElement("option")
    newopt.innerText = currcode
    newopt.value = currcode

    select.append(newopt)
  }
  select.addEventListener("change", (evt) => {
    upadateflag(evt.target)
  })
}

const upadateflag = (element) => {
  let currcode = element.value
  let countrycode = countryList[currcode]
  let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
  let img = element.parentElement.querySelector("img")
  img.src = newsrc
}


btn.addEventListener("click", async (evt) => {
  evt.preventDefault()
  let amt = document.querySelector(".amount input")
  let amtval = amt.value
  if (amtval === " " || amtval < 1) {
    amtval = 1
    amt.value = amtval
  }
  const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
  let response = await fetch(URL)
  // console.log(response);
  let data = await response.json()
  console.log(data);
  let rate = data[fromCurr.value.toLowerCase()][toCurr.value];

  console.log(rate);
  let final = (amtval * rate).toFixed(2);
  document.querySelector(".msg").innerText = `1 ${fromCurr.value.toLowerCase()} = ${final}${toCurr.value}`

})

