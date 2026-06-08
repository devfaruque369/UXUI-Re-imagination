// Simple initializer for future interactive behavior
document.addEventListener('DOMContentLoaded', function () {
  const buttons = document.querySelectorAll('.button');
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      button.blur();
    });
  });
});
