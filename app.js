const API = "http://127.0.0.1:8000";

let fileData = null;

document.getElementById("file").onchange = (e) => {
  fileData = e.target.files[0];

  const img = document.getElementById("img");
  img.src = URL.createObjectURL(fileData);
};

async function upload() {

  const formData = new FormData();
  formData.append("file", fileData);

  const res = await fetch(API + "/predict/", {
    method: "POST",
    body: formData
  });

  const data = await res.json();
  const result = data.data;

  draw(result);
}

/* =========================
   YOLO VISUALIZATION ENGINE
========================= */
function draw(result) {

  const img = document.getElementById("img");
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = img.width;
  canvas.height = img.height;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const scaleX = canvas.width / result.image_width;
  const scaleY = canvas.height / result.image_height;

  result.boxes.forEach(box => {

    const x = box.x1 * scaleX;
    const y = box.y1 * scaleY;
    const w = (box.x2 - box.x1) * scaleX;
    const h = (box.y2 - box.y1) * scaleY;

    ctx.strokeStyle = "#4A90A4";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);

    ctx.fillStyle = "#4A90A4";
    ctx.fillText(
      `${box.class} ${(box.confidence * 100).toFixed(1)}%`,
      x,
      y - 5
    );
  });
}