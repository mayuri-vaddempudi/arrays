// don't touch the window.addEventListener line, or the closing }); at the end of the file
window.addEventListener("load", function () {
  // don't touch this array
  let countryArray = [
    "Australia",
    "Chile",
    "Denmark",
    "France",
    "Germany",
    "India",
    "Japan",
    "Morocco",
    "New Zealand",
    "Portugal",
    "Sweden",
    "Turkey"
  ];

  console.log(countryArray.join(" - "))

  console.log(countryArray[6])

  for (let i = 0; i < 5; i++) {
    console.log(countryArray[i])
  }


  let i = countryArray.length - 5;
  for (i; i < countryArray.length; i++) {
    console.log(countryArray[i])
  }

  //countryArray.push("Vietnam");

  countryArray[12] = "Vietnam"
  console.log(countryArray)

  let firstCountry = countryArray.shift()
  console.log(countryArray)
  countryArray.push(firstCountry)
  console.log(countryArray)
  //countryArray.push(countryArray.shift())

  let exercise7 = document.getElementById("exercise7");

  for (let i = 0; i <= countryArray.length - 1; i += 3) {
    {
      let p = document.createElement("p"); // create paragraph
      p.textContent = countryArray[i];     // add text
      exercise7.appendChild(p);            // insert into div
    }
  }

  // ex - 8

  let exercise8 = document.getElementById("exercise8");
  let japanIndex = countryArray.indexOf("Japan");
  let infoDiv = document.createElement("div");
  infoDiv.textContent = `Japan is at index: ${japanIndex}`;
  exercise8.appendChild(infoDiv);

  //ex-9

  let newArray = [];
  for (let i = countryArray.length - 2; i >= 0; i -= 2) {
    newArray.push(countryArray[i]);
  }
  console.log(newArray);
  const ELEMENT = this.document.querySelector("#exercise9");
  ELEMENT.textContent = newArray;

  //ex -10

  let countryFromNewArray = newArray[2];
  let indexInOriginal = countryArray.indexOf(countryFromNewArray);

  alert(`Country: ${countryFromNewArray}, Index in original array: ${indexInOriginal}`);

  //ex - 11

  let array1 = countryArray[0];
  let array2 = countryArray[1];

  let maxLength = Math.max(array1.length, array2.length);

  for (let i = 0; i < maxLength; i++) {
    let country1 = array1[i % array1.length];
    let country2 = array2[i % array2.length];

    console.log(`"${country1}" (of first array) : "${country2}" (of second array)`);
  }

});
