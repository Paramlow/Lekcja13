$(document).ready(function () {

  // Własna metoda do sprawdzania loginu AJAX
  $.validator.addMethod("checkUsername", function (value, element) {

    let isValid = false;

    $.ajax({
      url: "users.json",
      type: "GET",
      dataType: "json",
      async: false,
      success: function (data) {

        const existingUsers = data.users;

        isValid = !existingUsers.includes(value);
      }
    });

    return isValid;

  }, "Ta nazwa użytkownika już istnieje.");



  $("#registerForm").validate({

    rules: {

      name: {
        required: true,
        minlength: 2
      },

      username: {
        required: true,
        minlength: 3,
        checkUsername: true
      },

      email: {
        required: true,
        email: true
      },

      age: {
        required: true,
        digits: true,
        min: 18
      },

      password: {
        required: true,
        minlength: 6
      },

      confirmPassword: {
        required: true,
        equalTo: "#password"
      }
    },

    messages: {

      name: {
        required: "Podaj swoje imię.",
        minlength: "Imię musi mieć minimum 2 znaki."
      },

      username: {
        required: "Podaj nazwę użytkownika.",
        minlength: "Login musi mieć minimum 3 znaki.",
        checkUsername: "Ta nazwa użytkownika jest już zajęta."
      },

      email: {
        required: "Podaj adres email.",
        email: "Podaj poprawny adres email."
      },

      age: {
        required: "Podaj wiek.",
        digits: "Wiek może zawierać tylko cyfry.",
        min: "Musisz mieć minimum 18 lat."
      },

      password: {
        required: "Podaj hasło.",
        minlength: "Hasło musi mieć minimum 6 znaków."
      },

      confirmPassword: {
        required: "Powtórz hasło.",
        equalTo: "Hasła muszą być identyczne."
      }
    },

    submitHandler: function (form) {
      alert("Formularz został poprawnie wysłany!");
      form.reset();
    }

  });

});