const timeEl = document.getElementById("time");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

// 経過時間（ミリ秒）
let elapsedMs = 0;

// setInterval のID
let timerId = null;

// 計測の基準時刻（performance.now）
let lastTick = 0;

// 表示更新（時:分:秒:1/100秒）
function render() {
  const totalDeci = Math.floor(elapsedMs / 100); // 1/10秒
  const deci = totalDeci % 10;

  const totalSec = Math.floor(elapsedMs / 1000);
  const sec = totalSec % 60;

  const totalMin = Math.floor(totalSec / 60);
  const min = totalMin % 60;

  const hour = Math.floor(totalMin / 60);

  timeEl.textContent = `${hour}:${min}:${sec}:${deci}`;
}

function setRunningUI(isRunning) {
  startBtn.disabled = isRunning;
  stopBtn.disabled = !isRunning;
  // リセットは「一度でも動かした/止めた後に押せる」ようにしたいので、
  // ここでは制御せず、状態に応じて別で制御します
}

function start() {
  if (timerId !== null) return;

  setRunningUI(true);
  resetBtn.disabled = true; // 動作中はリセット不可（画像っぽく）

  lastTick = performance.now();
  timerId = setInterval(() => {
    const now = performance.now();
    elapsedMs += now - lastTick;
    lastTick = now;
    render();
  }, 10); // 10msごとに更新
}

function stop() {
  if (timerId === null) return;

  clearInterval(timerId);
  timerId = null;

  setRunningUI(false);
  // 止めたらリセット可能
  resetBtn.disabled = elapsedMs <= 0;
}

function reset() {
  elapsedMs = 0;
  render();

  // 初期状態に戻す
  startBtn.disabled = false;
  stopBtn.disabled = true;
  resetBtn.disabled = true;
}

startBtn.addEventListener("click", start);
stopBtn.addEventListener("click", stop);
resetBtn.addEventListener("click", reset);

// 初期表示
render();
