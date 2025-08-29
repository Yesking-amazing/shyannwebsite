// Smooth scrolling for in-page anchors
document.addEventListener("click", (e) => {
  const target = e.target.closest('a[href^="#"]');
  if (!target) return;
  const id = target.getAttribute("href");
  if (id.length > 1) {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

// Quick add image to placeholders
const placeholders = document.querySelectorAll('.placeholder');
placeholders.forEach((ph) => {
  ph.addEventListener('click', async () => {
    const choice = confirm('Click OK to paste an image URL, or Cancel to upload from your computer.');
    if (choice) {
      const url = prompt('Paste an image URL to add (JPEG/PNG recommended):');
      if (!url) return;
      try {
        const figure = document.createElement('figure');
        figure.className = 'card image-slot';
        const img = document.createElement('img');
        img.src = url;
        img.alt = 'User-added photo';
        const caption = document.createElement('figcaption');
        caption.textContent = 'Added photo';
        figure.appendChild(img);
        figure.appendChild(caption);
        ph.replaceWith(figure);
      } catch (err) {
        alert('Could not add image. Please try another URL.');
      }
    } else {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.onchange = () => {
        const file = input.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const figure = document.createElement('figure');
          figure.className = 'card image-slot';
          const img = document.createElement('img');
          img.src = String(reader.result);
          img.alt = file.name || 'User-added photo';
          const caption = document.createElement('figcaption');
          caption.textContent = file.name || 'Added photo';
          figure.appendChild(img);
          figure.appendChild(caption);
          ph.replaceWith(figure);
        };
        reader.readAsDataURL(file);
      };
      input.click();
    }
  });
});


