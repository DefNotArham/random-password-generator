const lowercase = "abcdefghijklmnopqrstuvwxyz";
const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = "!@#$%^&*-+=?";

const generateBtn = document.getElementById("generateBtn");
generateBtn.addEventListener("click", generate);

const result = document.getElementById("passInput");

function generate() {
  let characters = "";

  if (document.getElementById("lowercase").checked) {
    characters += lowercase;
  }
  if (document.getElementById("uppercase").checked) {
    characters += uppercase;
  }
  if (document.getElementById("numbers").checked) {
    characters += numbers;
  }
  if (document.getElementById("symbols").checked) {
    characters += symbols;
  }

  if (characters != "") {
    const length = Number(
      document.getElementById("slider").value
    );

    let password = "";
    for (let i = 0; i < length; i++) {
      const index = Math.floor(
        Math.random() * characters.length
      );

      password += characters[index];
    }

    result.value = password;
  } else {
    result.value = "";
  }
}

const sliderLabel = document.getElementById("sliderLabel");
const slider = document.getElementById("slider");

slider.addEventListener("input", () => {
  sliderLabel.innerText = `Password Length ${slider.value}`;
});

const copyBtn = document.getElementById("copyBtn");

copyBtn.addEventListener("click", () => {
  if (!document.getElementById("passInput").value) return;

  copyBtn.innerText = "Copied!";
  navigator.clipboard.writeText(
    document.getElementById("passInput").value
  );

  setTimeout(() => {
    copyBtn.innerText = "Copy Password!";
  }, 1500);
});
