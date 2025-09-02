const canvas = document.getElementById("flag");
const ctx = canvas.getContext("2d");
const message = document.getElementById("message");
const startBtn = document.getElementById("startBtn");
const anthem = document.getElementById("anthem");
const celebration = document.getElementById("celebration");
const tribute = document.getElementById("tribute");

const flag = {
  x: 50,
  y: 50,
  width: 500,
  height: 300,
  star: {
    cx: 300,
    cy: 200,
    outerRadius: 60,
    innerRadius: 24
  }
};

setTimeout(() => startBtn.style.display = "inline-block", 1000);

startBtn.onclick = () => {
  if (confirm("Mở một bài hát nghe cho hào hùng nhé?")) {
    anthem.play();
  }
  message.style.display = "none";
  startBtn.style.display = "none";
  drawRectangleStepByStep(drawStarStepByStep);
};

function drawRectangleStepByStep(cb) {
  const {x, y, width, height} = flag;
  ctx.strokeStyle = "black";
  ctx.lineWidth = 2;
  let steps = [
    [x, y, x + width, y],
    [x + width, y, x + width, y + height],
    [x + width, y + height, x, y + height],
    [x, y + height, x, y]
  ];
  let i = 0;
  function drawNextLine() {
    if (i >= steps.length) {
      ctx.fillStyle = "red";
      ctx.fillRect(x + 1, y + 1, width - 2, height - 2);
      cb();
      return;
    }
    let [x1, y1, x2, y2] = steps[i++];
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    setTimeout(drawNextLine, 400);
  }
  drawNextLine();
}

function drawStarStepByStep() {
  const {cx, cy, outerRadius, innerRadius} = flag.star;
  const points = [];
  for (let i = 0; i < 10; i++) {
    let angle = Math.PI / 5 * i - Math.PI / 2;
    let r = i % 2 === 0 ? outerRadius : innerRadius;
    let x = cx + r * Math.cos(angle);
    let y = cy + r * Math.sin(angle);
    points.push([x, y]);
  }
  let i = 0;
  ctx.strokeStyle = "yellow";
  ctx.lineWidth = 2;
  function drawLine() {
    if (i === 0) {
      ctx.beginPath();
      ctx.moveTo(...points[0]);
    }
    if (i < points.length) {
      ctx.lineTo(...points[i]);
      ctx.stroke();
      i++;
      setTimeout(drawLine, 400);
    } else {
      ctx.closePath();
      ctx.fillStyle = "yellow";
      ctx.fill();
      setTimeout(showCelebration, 1500);
    }
  }
  drawLine();
}

function showCelebration() {
  document.body.style.background = "crimson";
  document.body.style.color = "white";
  celebration.style.opacity = 1;
  celebration.style.transform = "translateY(0)";

  setTimeout(() => {
    typeText(
      "Chúng ta cùng nhau tưởng nhớ công lao to lớn của các thế hệ cha anh, những người đã hy sinh xương máu để giành lại độc lập tự do cho dân tộc. Hãy luôn trân trọng, biết ơn và tiếp bước để xây dựng một Việt Nam hùng cường, thịnh vượng. \n\n" +
      "Lịch sử đã chứng minh, lòng yêu nước chính là sức mạnh to lớn nhất gắn kết triệu con tim Việt Nam, vượt qua mọi khó khăn thử thách, đánh bại mọi kẻ thù xâm lược. Ngày hôm nay, chúng ta được sống trong hòa bình, được học tập và phát triển, đó chính là nhờ máu xương, mồ hôi và nước mắt của cha ông ta. \n\n" +
      "Thế hệ trẻ hôm nay cần tiếp nối tinh thần kiên cường ấy, dám nghĩ, dám làm, dám sáng tạo, để đưa đất nước vươn tầm thế giới. Mỗi hành động nhỏ bé, từ lòng biết ơn, sự tử tế, đến sự cống hiến trong lao động và học tập, đều là cách để chúng ta tri ân những người đi trước. \n\n" +
      "Hãy luôn giữ ngọn lửa yêu nước cháy mãi trong tim, để Việt Nam không chỉ là niềm tự hào của quá khứ, mà còn là biểu tượng của tương lai – một dân tộc giàu mạnh, văn minh và trường tồn.",
      tribute,
      () => {
        // sau khi gõ text xong thì bắn pháo hoa
        startFireworks();
      }
    );
  }, 3000);
}

function typeText(text, element, callback) {
  let i = 0;
  element.style.opacity = 1;
  element.textContent = "";
  function typing() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(typing, 50);
    } else if (callback) {
      callback();
    }
  }
  typing();
}

setTimeout(() => {
  window.location.href = "vn.html";
}, 70000);