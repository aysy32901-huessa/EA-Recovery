const cloudName = 'duvhbstqm'; // Cloud Name
const unsignedUploadPreset = 'vjupjtgc'; // Upload Preset

const form = document.getElementById('reportForm');
const whatsappNumber = '201062454091'; // رقمك بالصيغة الدولية

form.addEventListener('submit', function(e){
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const phone = form.phone.value.trim();
  const device = form.device.value.trim();
  const imei = form.imei.value.trim();
  const description = form.description.value.trim();
  const imageFile = form.deviceImage.files[0];

  if(imageFile){
    const formData = new FormData();
    formData.append('file', imageFile);
    formData.append('upload_preset', unsignedUploadPreset);

    fetch(`https://api.cloudinary.com/v1_1/${cloudName}/upload`, {
      method: 'POST',
      body: formData
    })
    .then(response => response.json())
    .then(data => {
      const imageUrl = data.secure_url;
      sendWhatsApp(name, email, phone, device, imei, description, imageUrl);
    })
    .catch(err => {
      console.error('خطأ في رفع الصورة:', err);
      alert('حدث خطأ أثناء رفع الصورة، حاول مرة أخرى.');
    });

  } else {
    sendWhatsApp(name, email, phone, device, imei, description, null);
  }
});

function sendWhatsApp(name, email, phone, device, imei, description, imageUrl){
  let message = `بلاغ جديد من EA Recovery:%0A` +
                `الاسم: ${name}%0A` +
                `البريد: ${email}%0A` +
                `رقم الهاتف: ${phone}%0A` +
                `نوع الجهاز: ${device}%0A` +
                `IMEI / Serial: ${imei}%0A` +
                `وصف الحالة: ${description}`;

  if(imageUrl){
    message += `%0Aرابط صورة الجهاز: ${imageUrl}`;
  }

  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${message}`;
  window.open(whatsappURL, '_blank');

  form.reset();
}
