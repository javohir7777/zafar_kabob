console.log("Signup frontend javascript file");

document.querySelectorAll(".toggle-password").forEach(function (icon) {
  function toggle() {
    var wrap = icon.closest(".password-wrap");
    var input = wrap.querySelector("input");
    var show = input.type === "password";
    input.type = show ? "text" : "password";
    wrap.classList.toggle("is-visible", show);
    icon.setAttribute("aria-label", show ? "Hide password" : "Show password");
  }
  icon.addEventListener("click", toggle);
  icon.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  });
});

document.querySelectorAll(".toggle-password").forEach(function (icon) {
  function toggle() {
    var wrap = icon.closest(".password-wrap");
    var input = wrap.querySelector("input");
    var show = input.type === "password";
    input.type = show ? "text" : "password";
    wrap.classList.toggle("is-visible", show);
    icon.setAttribute("aria-label", show ? "Hide password" : "Show password");
  }
  icon.addEventListener("click", toggle);
  icon.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  });
});

$(function () {
  const fileTarget = $(".file-box .upload-hidden");
  let filename;

  fileTarget.on("change", function () {
    if (window.FileReader) {
      const uploadFile = $(this)[0].files[0],
        fileType = uploadFile["type"],
        validImageType = ["image/jpg", "image/jpeg", "image/png"];
      if (!validImageType.includes(fileType)) {
        alert("Please insert only jpeg, jpg and png!");
      } else {
        if (uploadFile) {
          console.log(URL.createObjectURL(uploadFile));
          $(".upload-img-frame")
            .attr("src", URL.createObjectURL(uploadFile))
            .addClass("success");
        }
        filename = $(this)[0].files[0].name;
      }
      $(this).siblings(".upload-name").val(filename);
    }
  });
});

function validateSignupForm() {
  const memberNick = $(".member-nick").val(),
    memberPhone = $(".member-phone").val(),
    memberPassword = $(".member-password").val(),
    confirmPassword = $(".confirm-password").val();

  if (
    memberNick === "" ||
    memberPhone === "" ||
    memberPassword === "" ||
    confirmPassword === ""
  ) {
    alert("Pleace insert all requeiret inputs!");
    return false;
  }

  if (memberPassword !== confirmPassword) {
    alert("Password differs, pleace check!");
    return false;
  }

  const memberImage = $(".member-image").get(0).files[0].name
    ? $(".member-image").get(0).files[0].name
    : null;
  if (!memberImage) {
    alert("Please insert restaurant image!");
    return false;
  }
}
