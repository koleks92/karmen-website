// Address form

const form = document.querySelector("#address__form");
form.addEventListener("submit", validate);

const regxp_email =
  /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
const regxp_postcode = /^[0-9]{4}$/;

function validate(f) {
  const besked = document.querySelector("#address__message");

  besked.textContent = ""
  if (f.target.address.value === "") {
    f.preventDefault();
    besked.textContent = "Feltet 'Adresse' skal udfyldes";
    f.target.address.focus();
    return false;
  }

  if (f.target.city.value === "") {
    f.preventDefault();
    besked.textContent = "Feltet 'By' skal udfyldes";
    f.target.city.focus();
    return false;
  }

  if (!regxp_postcode.test(f.target.postcode.value)) {
    f.preventDefault();
    besked.textContent = "Feltet 'Postnummer' skal udfyldes med 4 cifre";
    f.target.postcode.focus();
    return false;
  }

  if (!regxp_email.test(f.target.email.value)) {
    f.preventDefault();
    besked.textContent =
      "Feltet 'Email' skal udfyldes med en gyldig mailadresse";
    f.target.email.focus();
    return false;
  }

  return true;
}
