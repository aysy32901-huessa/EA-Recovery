// اختيار الفورم
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
  e.preventDefault(); // منع إعادة تحميل الصفحة

  // جلب البيانات
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if(name === '' || email === '' || message === '') {
    alert('من فضلك املأ جميع الحقول');
    return;
  }

  // رسالة تأكيد للمستخدم
  alert(`تم إرسال رسالتك بنجاح!\n\nالاسم: ${name}\nالبريد: ${email}\nرسالتك: ${message}`);

  // إعادة تعيين الفورم
  contactForm.reset();
});
