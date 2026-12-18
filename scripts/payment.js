import { PRICES } from "./prices.js";

// Address form
const addressForm = document.querySelector("#address__form");
// Card form
const cardForm = document.querySelector("#card__form");

// Validate
addressForm.addEventListener("submit", validateAddress);
cardForm.addEventListener("submit", validateCard);

// First step checker
let isFirstForm = false;

// REGXP
const regxp_email =
  /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
const regxp_postcode = /^[0-9]{4}$/;
const regxp_card =
  /^(?:4[0-9]{12}(?:[0-9]{3})?|(?:5[1-5][0-9]{2}|222[1-9]|22[3-9][0-9]|2[3-6][0-9]{2}|27[01][0-9]|2720)[0-9]{12}|3[47][0-9]{13}|3(?:0[0-5]|[68][0-9])[0-9]{11}|6(?:011|5[0-9]{2})[0-9]{12}|(?:2131|1800|35\d{3})\d{11})$/;

function validateAddress(f) {
  const besked = document.querySelector("#address__message");

  besked.textContent = "";
  // Adress
  if (f.target.address.value === "") {
    f.preventDefault();
    besked.textContent = "Feltet 'Adresse' skal udfyldes";
    f.target.address.focus();
    return false;
  }

  // City
  if (f.target.city.value === "") {
    f.preventDefault();
    besked.textContent = "Feltet 'By' skal udfyldes";
    f.target.city.focus();
    return false;
  }

  // Post
  if (!regxp_postcode.test(f.target.postcode.value)) {
    f.preventDefault();
    besked.textContent = "Feltet 'Postnummer' skal udfyldes med 4 cifre";
    f.target.postcode.focus();
    return false;
  }

  // Email
  if (!regxp_email.test(f.target.email.value)) {
    f.preventDefault();
    besked.textContent =
      "Feltet 'Email' skal udfyldes med en gyldig mailadresse";
    f.target.email.focus();
    return false;
  }

  f.preventDefault();

  // Set first form done
  isFirstForm = true;

  cardForm.querySelector("input, select, textarea").focus();
}

function validateCard(f) {
  if (!isFirstForm) {
    f.preventDefault();
    addressForm.querySelector("input, select, textarea").focus();

    return;
  }

  const besked = document.querySelector("#card__message");

  besked.textContent = "";
  // Card nummer
  if (!regxp_card.test(f.target.kort_nummer.value.replace(/\s/g, ""))) {
    f.preventDefault();
    besked.textContent =
      "Feltet 'Kort nummer' skal udfyldes med et gyldigt kortnummer";
    f.target.kort_nummer.focus();
    return false;
  }

  // Date
  if (f.target.date.value === "") {
    f.preventDefault();
    besked.textContent = "Feltet 'Udløbsdato' skal udfyldes";
    f.target.date.focus();
    return false;
  }

  // CVV
  if (!/^\d{3,4}$/.test(f.target.cvv.value)) {
    f.preventDefault();
    besked.textContent = "Feltet 'CVV' skal udfyldes med 3 eller 4 cifre";
    f.target.cvv.focus();
    return false;
  }

  // Name
  if (f.target.name.value === "") {
    f.preventDefault();
    besked.textContent = "Feltet 'Name' skal udfyldes";
    f.target.name.focus();
    return false;
  }

  return true;
}

// Card selector
const paymentSelectors = document.querySelectorAll(".payment__choice");
const paymentCards = document.querySelectorAll(".payment__card");

paymentSelectors.forEach((selector) => {
  selector.addEventListener("click", () => {
    // Change the selector
    paymentSelectors.forEach((s) => {
      s.classList.remove("selected");
    });
    selector.classList.add("selected");

    // Change the card
    paymentCards.forEach((card) => {
      card.classList.remove("show");

      if (card.id === selector.dataset.target) {
        card.classList.add("show");
      }
    });
  });
});

// Fill the Overview data

// Staffeli
const staffeliAmount = localStorage.getItem("Mini staffeli");
const staffeliDiv = document.querySelector("#staffeli__amount");
staffeliDiv.innerHTML = staffeliAmount + " stk.";

// Sukkulent
const sukkulentAmount = localStorage.getItem("Sukkulent");
const sukkulentDiv = document.querySelector("#sukkulent__amount");
sukkulentDiv.innerHTML = sukkulentAmount + " stk.";

// Sum
const sumWithoutTaxDiv = document.querySelector("#sum_without_tax");
const sumWithoutTax =
  staffeliAmount * PRICES.staffeli + sukkulentAmount * PRICES.sukkulent;
sumWithoutTaxDiv.innerHTML = sumWithoutTax + " dkk";

// Moms
const taxDiv = document.querySelector("#tax");
taxDiv.innerHTML = sumWithoutTax * 0.25 + " dkk";

const sumWithTaxDiv = document.querySelector("#sum_with_tax");
sumWithTaxDiv.innerHTML = sumWithoutTax + 30 + sumWithoutTax * 0.25 + " dkk";
