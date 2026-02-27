(function () {
  const FULL_LENGTH = 10; // 10 цифр после +7

  function getDigits(str) {
    return str.replace(/\D/g, '');
  }

  function formatPhone(digits) {
    if (!digits.length) return '';
    let d = digits;
    if (d[0] === '7' || d[0] === '8') d = d.slice(1);
    let result = '+7';
    if (d.length > 0) result += '(' + d.slice(0, 3);
    if (d.length > 3) result += ')' + d.slice(3, 6);
    if (d.length > 6) result += '-' + d.slice(6, 8);
    if (d.length > 8) result += '-' + d.slice(8, 10);
    return result;
  }

  function isValidFullNumber(digits) {
    return digits.length === FULL_LENGTH;
  }

  function initPhoneMask(input) {
    input.addEventListener('focus', function () {
      if (!this.value) this.value = '+7';
    });

    input.addEventListener('input', function () {
      const digits = getDigits(this.value);
      let d = digits;
      if (d[0] === '8') d = d.slice(1);
      if (d[0] === '7') d = d.slice(1);
      this.value = formatPhone(d);
    });

    input.addEventListener('blur', function () {
      const digits = getDigits(this.value);
      let d = digits;
      if (d[0] === '8') d = d.slice(1);
      if (d[0] === '7') d = d.slice(1);
      if (this.value && !isValidFullNumber(d)) this.value = '';
    });

  }

  document.querySelectorAll('input[name="tel"]').forEach(initPhoneMask);
})();
