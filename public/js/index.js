function getTime(time) {
  var date = new Date(time);
  var Y = date.getFullYear() + "-";
  var M =
    (date.getMonth() + 1 < 10
      ? "0" + (date.getMonth() + 1)
      : date.getMonth() + 1) + "-";
  var D = (date.getDate() < 10 ? "0" + date.getDate() : date.getDate()) + " ";
  var h =
    (date.getHours() < 10 ? "0" + date.getHours() : date.getHours()) + ":";
  var m =
    (date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()) +
    ":";
  var s = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
  return Y + M + D + h + m + s;
}
// 获取用于显示控制台输出的元素
const consoleOutput = document.querySelector(".output-box");
// 定义一个函数，用于将控制台信息添加到页面上
function logToPage(message, type = "log") {
  // 创建一个新的div元素来显示信息
  const logEntry = document.createElement("div");
  logEntry.className = `console-log console-log-${type}`;
  logEntry.textContent = `[${getTime(Date.now())}] ${message}`;
  // 将新的div元素添加到页面上
  consoleOutput.insertBefore(logEntry, consoleOutput.firstChild);
  // 滚动到顶部
  consoleOutput.scrollTop = 0;
}
// 重写console.log方法
console.log = function (message) {
  logToPage(message, "log");
};
// 重写console.warn方法
console.warn = function (message) {
  logToPage(message, "warn");
};
// 重写console.error方法
console.error = function (message) {
  logToPage(message, "error");
};
