// Grab the elements

const form = document.querySelector("#form"); // class selector(".");
const formError = document.querySelector(".form__error");

const inputUsername = form["username"];
const inputEmail = form["email"];
const inputPassword = form["password"];
const inputRepeatPassword = form["repeat-password"];

const passwordRevealButton = document.querySelector("#password-button");
const passwordRepeatRevealButton = document.querySelector(
  "#repeat-password-button",
);

const profileUsername = document.querySelector(".profile__username");
const profileEmail = document.querySelector(".profile__email");

/**
 * Function that handles the profile form submission
 * and updates the profile section to reflect the new values
 * @param {SubmitEvent} event
 */
function handleProfileSubmit(event) {
  // At the top. Prevents issues
  event.preventDefault();

  const username = inputUsername.value;
  const email = inputEmail.value;
  const password = inputPassword.value;
  const repeatPassword = inputRepeatPassword.value;

  if (password !== repeatPassword) {
    formError.textContent = "Passwords need to match!";
    return; // Returns can be used to exit the function early
  }

  profileUsername.textContent = username;
  profileEmail.textContent = email;

  /**
   * Clearing the fields
   * should only be done after
   * the transaction(whatever it might be) is done
   */

  //form.reset(); // ===>  event.target.reset();
}

/**
 * Changes the input type from "password" to "text" and visceversa,
 * also toggles the modifier "form__input-password-btn_visible" class on the button
 * @param {Element} input
 * @param {Element} button
 *
 */
function togglePasswordVisibility(input, button) {
  // let targetType;
  // if (input.type === "password") {
  //   targetType = "text";
  // } else {
  //   targetType = "password";
  // }

  // condition ? positive : false

  button.classList.toggle("form__input-password-btn_visible");
  input.type = input.type === "password" ? "text" : "password";
}

form.addEventListener("submit", handleProfileSubmit);

passwordRevealButton.addEventListener("click", function () {
  togglePasswordVisibility(inputPassword, passwordRevealButton);
});

passwordRepeatRevealButton.addEventListener("click", function () {
  togglePasswordVisibility(inputRepeatPassword, passwordRepeatRevealButton);
});
