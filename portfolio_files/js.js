document.addEventListener("DOMContentLoaded", function () {
  let text = "UI/UX Designer.";
  let index = 0;
  let speed = 100; // Typing speed (ms)
  let typedTextElement = document.getElementById("typed-text");

  function typeWriter() {
    if (index < text.length) {
      typedTextElement.innerHTML += text.charAt(index);
      index++;
      setTimeout(typeWriter, speed);
    }
  }

  typeWriter();
});
