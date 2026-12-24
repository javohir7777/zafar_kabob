console.log("Signup frontend javascript file v2");

/* Parolni ko'rsatish / yashirish (bu kod faqat BIR marta bo'lishi kerak) */
document.querySelectorAll(".toggle-password").forEach(function (icon) {
  // bitta tugmaga ikkinchi marta hodisa ulanmaydi
  if (icon.dataset.ready) return;
  icon.dataset.ready = "1";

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

  fileTarget.on("change", function () {
    const uploadFile = this.files[0];
    if (!uploadFile) return; // tanlash bekor qilindi

    const validImageType = ["image/jpg", "image/jpeg", "image/png"];
    if (!validImageType.includes(uploadFile.type)) {
      alert("Please insert only jpeg, jpg and png!");
      this.value = ""; // noto'g'ri fayl yuborilib ketmasin
      $(".upload-img-frame")
        .attr("src", "/img/default.jpeg")
        .removeClass("success");
      $(this).siblings(".upload-name").val("Choose image");
      return;
    }

    $(".upload-img-frame")
      .attr("src", URL.createObjectURL(uploadFile))
      .addClass("success");
    $(this).siblings(".upload-name").val(uploadFile.name);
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
    alert("Please insert all required inputs!");
    return false;
  }

  if (memberPassword !== confirmPassword) {
    alert("Password differs, please check!");
    return false;
  }

  if (!$(".member-image").get(0).files[0]) {
    alert("Please insert restaurant image!");
    return false;
  }
}
