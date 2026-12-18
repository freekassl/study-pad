// 힌트 그림 저장 버튼 (문제 그림의 "이미지 저장"과 같은 방식: 공유 시트, 안 되면 내려받기)
(function () {
function setKey() { var m = location.search.match(/[?&]set=([^&]+)/); try { return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : ''; } catch (e) { return ''; } }
function fileName(card) {
var t = card && card.querySelector('.tag');
var lab = t ? String(t.textContent || '').replace(/^\s*문제\s*/, '').trim() : '';
var s = setKey();
var base = (s ? s + '-' : '') + (lab || '') + ' 힌트';
return base.replace(/[\\\/:*?"<>|\s]+/g, '_') + '.png';
}
function toBlob(src) {
var b64 = src.split(',')[1], bin = atob(b64), arr = new Uint8Array(bin.length);
for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
return new Blob([arr], { type: 'image/png' });
}
function download(blob, name) {
var url = URL.createObjectURL(blob);
var a = document.createElement('a');
a.href = url; a.download = name;
document.body.appendChild(a); a.click(); a.remove();
setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
}
function saveImg(src, name) {
var blob = toBlob(src), file = null;
try { file = new File([blob], name, { type: 'image/png' }); } catch (e) {}
if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
navigator.share({ files: [file] }).catch(function (err) {
if (err && err.name === 'AbortError') return;
download(blob, name);
});
return;
}
download(blob, name);
}
function add(img) {
if (img.__hintSave) return;
var src = img.getAttribute('src') || '';
if (src.indexOf('data:image/png;base64,') !== 0) return;
img.__hintSave = true;
var card = img.closest ? img.closest('.card') : null;
var name = fileName(card);
var b = document.createElement('button');
b.type = 'button';
b.textContent = '힌트 이미지 저장';
b.style.cssText = 'display:block;margin-top:8px;padding:9px 16px;font:inherit;font-size:15px;border:2px solid #4b2a6e;color:#4b2a6e;background:#fff;border-radius:12px;cursor:pointer;';
b.onclick = function () { saveImg(src, name); };
var h = document.createElement('div');
h.textContent = '안 되면 그림을 길게 눌러서 "사진에 저장"을 골라도 돼.';
h.style.cssText = 'font-size:13px;color:#8a8a8a;margin-top:4px;line-height:1.4;';
img.parentNode.insertBefore(h, img.nextSibling);
img.parentNode.insertBefore(b, img.nextSibling);
}
function scan() { var a = document.querySelectorAll('.hintbox img'); for (var i = 0; i < a.length; i++) add(a[i]); }
if (window.MutationObserver) new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan); else scan();
})();
