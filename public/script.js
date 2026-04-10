const form = document.getElementById('make-form');
const submitBtn = document.getElementById('submitBtn');
const spinner = document.getElementById('spinner');
const btnText = document.getElementById('btnText');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  submitBtn.disabled = true;
  spinner.classList.remove('d-none');
  btnText.innerText = '取得中...';

  const formData = new FormData(form);
  const params = new URLSearchParams(formData);

  try {
    const response = await fetch('/submit', {
      method: 'POST',
      body: params,
    });

    if (response.ok) {
      const blob = await response.blob();
      const imageUrl = URL.createObjectURL(blob);

      const modalElement = document.getElementById('screenshotModal');
      const modalImage = document.getElementById('modalImage');
      const downloadBtn = document.getElementById('downloadBtn');

      modalImage.src = imageUrl;
      downloadBtn.href = imageUrl;

      const myModal = new bootstrap.Modal(modalElement);
      myModal.show();
    } else {
      alert('エラーが発生しました');
    }
  } catch (error) {
    console.error(error);
    alert('通信に失敗しました');
  } finally {
    submitBtn.disabled = false;
    spinner.classList.add('d-none');
    btnText.innerText = 'スクリーンショットを取得';
  }
});