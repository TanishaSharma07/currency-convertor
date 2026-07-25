let dropdowns = document.querySelectorAll(".dropdown select"); // dropdown select for accessing 2 select of dropdown
let msg = document.querySelector(".msg");
let btn = document.querySelector("button");
let fromExchange = document.querySelector("select[name='from']");
let ToExchange = document.querySelector("select[name='To']");

for (let select of dropdowns) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    }
    if (select.name === "To" && currCode === "INR") {
      newOption.selected = "selected";
    }
    //both if st. to select inr and usd initially in dropdowns
    select.append(newOption);
  }
  select.addEventListener("change", (evt) => {
    flagChange(evt.target); // evt.target holds select element
  });
}

const flagChange = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

btn.addEventListener("click", async (evt) => {
  //evt holds all the s
  evt.preventDefault();
  let amt = document.querySelector(".amount input");
  let amtVal = amt.value;

  let fromCountry = fromExchange.value;
  console.log("fetching currency", fromCountry);
  let fetchUrl = await fetch(
    `https://api.exchangerate-api.com/v4/latest/${fromCountry}`,
  );
  let response = await fetchUrl.json();
  console.log(response);
  let toCountry = ToExchange.value;
  let exchangeRate = response.rates[toCountry];
  console.log(exchangeRate);
  let finalExchaneRate = amtVal * exchangeRate;
  console.log(finalExchaneRate);
  msg.innerText = `${amtVal} ${fromCountry}= ${finalExchaneRate} ${toCountry}`;
});
