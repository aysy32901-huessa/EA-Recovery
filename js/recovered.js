const form = document.getElementById('recoverForm');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // هنا ممكن تضيف أي تحققات إضافية على الفورم لو حبيت
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  if (name === '' || email === '' || message === '') {
    alert('من فضلك اكمل جميع الحقول قبل الإرسال.');
    return;
  }

  // رسالة وهمية للمستخدم
  alert('تم إرسال بياناتك، وستصلك رسالة في أقرب وقت للتأكيد.');

  // تفريغ الفورم بعد الإرسال
  form.reset();
});
