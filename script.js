let emailValid = false;
    let passwordValid = false;

    // EMAIL onchange (20 marks)
    function validateEmail() {
      const email = document.getElementById("email").value;
      const emailError = document.getElementById("emailError");

      if (email.length > 3 && email.includes("@") && email.includes(".")) {
        emailError.innerText = "";
        emailValid = true;
      } else {
        emailError.innerText =
          "Make sure email is more than 3 characters and has @ and .";
        emailValid = false;
      }
      showResult();
    }

    // PASSWORD onchange (20 marks)
    function validatePassword() {
      const password = document.getElementById("password").value;
      const passwordError = document.getElementById("passwordError");

      if (password.length > 8) {
        passwordError.innerText = "";
        passwordValid = true;
      } else {
        passwordError.innerText =
          "Make sure password is more than 8 characters.";
        passwordValid = false;
      }
      showResult();
    }

    // Red / Green text (15 marks)
    function showResult() {
      const finalMsg = document.getElementById("finalMsg");

      if (emailValid && passwordValid) {
        finalMsg.innerText = "All good to go";
        finalMsg.className = "success";
      } else {
        finalMsg.innerText = "";
      }
    }

    // Submit + confirm + alert (15 marks)
    function handleSubmit() {
      if (!emailValid || !passwordValid) return;

      const confirmation = confirm("Are you sure you want to submit?");
      if (confirmation) {
        alert("successful signup!");
      } else {
        // Clearing all values (10 marks)
        document.getElementById("email").value = "";
        document.getElementById("password").value = "";
        document.getElementById("emailError").innerText = "";
        document.getElementById("passwordError").innerText = "";
        document.getElementById("finalMsg").innerText = "";
        emailValid = false;
        passwordValid = false;
      }
    }