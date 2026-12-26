// スリープタイマー用：別のタブを見ていても、1秒ごとに合図を送る
setInterval(() => postMessage(1), 1000);
