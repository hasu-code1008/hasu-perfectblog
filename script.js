const fileInput = document.getElementById('fileInput');
const downloadBtn = document.getElementById('downloadBtn');
const svgContainer = document.getElementById('svgContainer');
let currentSvgString = '';

fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const imageUrl = URL.createObjectURL(file);

  ImageTracer.imageToSVG(
    imageUrl,
    (svgstr) => {
      currentSvgString = svgstr;
      svgContainer.innerHTML = svgstr;
      downloadBtn.disabled = false;
      URL.revokeObjectURL(imageUrl);
    },
    'posterized2'
  );
});

downloadBtn.addEventListener('click', () => {
  const blob = new Blob([currentSvgString], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'converted.svg';
  a.click();
  URL.revokeObjectURL(url);
});
