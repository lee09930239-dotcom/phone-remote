// 手機遙控 固定入口（GAS 中繼）
// 指令碼屬性：WRITE_TOKEN（筆電寫入用）、READ_KEY（手機讀取用）。金鑰不要放進 repo。
// 部署：網頁應用程式，執行身分「我」，誰可以存取「所有人」。

var URL_RE = /^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/;
var STALE_MS = 12 * 3600 * 1000;

// 筆電啟動時 POST {"token":"...","url":"https://xxx.trycloudflare.com"}
function doPost(e) {
  var props = PropertiesService.getScriptProperties();
  var body = {};
  try { body = JSON.parse(e.postData.contents); } catch (err) {}
  var want = props.getProperty('WRITE_TOKEN');
  if (!want || body.token !== want || !URL_RE.test(String(body.url || ''))) {
    return ContentService.createTextOutput('denied');
  }
  props.setProperties({ CURRENT_URL: body.url, UPDATED_AT: String(Date.now()) });
  return ContentService.createTextOutput('ok');
}

// 手機開 .../exec?k=READ_KEY → 跳到目前的遙控網址
function doGet(e) {
  var props = PropertiesService.getScriptProperties();
  var key = props.getProperty('READ_KEY');
  var k = (e && e.parameter && e.parameter.k) || '';
  if (!key || k !== key) return page_('無權限', '');
  var url = props.getProperty('CURRENT_URL') || '';
  var at = Number(props.getProperty('UPDATED_AT') || 0);
  if (!url || !at || Date.now() - at > STALE_MS) {
    return page_('筆電可能已關機（超過 12 小時沒有新網址）。請確認筆電已開機並執行「啟動.bat」。', '');
  }
  return page_('正在前往手機遙控…', url);
}

function page_(msg, url) {
  var safe = String(msg).replace(/[<>&]/g, '');
  var html = '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<body style="font:18px sans-serif;padding:24px;text-align:center">' + safe;
  if (url) {
    html += '<p><a href="' + url + '" target="_top">沒有自動跳轉請點這裡</a></p>' +
      '<script>window.top.location.href=' + JSON.stringify(url) + ';</script>';
  }
  return HtmlService.createHtmlOutput(html + '</body>')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
