# إضافات الشات

إضافات JavaScript لغرفة الدردشة: الشطرنج، مغامرات سومر، شريط الإعلانات بالنقاط، وعداد رأس السنة.

## التركيب بالموقع

بلوحة تحكم الموقع، بمربع الأكواد، احذف أكواد الشطرنج وعداد السنة القديمة، وحط بدالها هذا السطر بس (كود الأسد يبقى مثل ما هو):

```js
(function(){var b='https://mansooralalaw.github.io/chat-addons/',v=Math.floor(Date.now()/6e5);['nawar-newyear.min.js','nawar-chess.min.js','nawar-ticker.min.js','nawar-sumer.min.js'].forEach(function(f){var s=document.createElement('script');s.src=b+f+'?v='+v;s.async=false;document.head.appendChild(s);});})();
```

هذا السطر يحمّل كل الإضافات من هنا، فحجمها ما يأثر على لوحة الموقع.

## الملفات

| الملف | الإضافة |
|---|---|
| `nawar-chess.min.js` | الشطرنج (ضد الكمبيوتر، لاعبين، أونلاين) |
| `nawar-sumer.min.js` | لعبة مغامرات سومر |
| `nawar-ticker.min.js` | شريط الإعلانات والنقاط |
| `nawar-newyear.min.js` | عداد رأس السنة والألعاب النارية |

## تعديل الإعدادات

كل ملف بأوله قسم «الإعدادات» مقروء (مثل `firebaseUrl` و `adminCodeHash`). افتح الملف هنا، اضغط ✏️، غيّر القيمة، واضغط Commit. التغيير يوصل للموقع خلال حوالي 10 دقايق.

حتى توكف إضافة، شيل اسم ملفها من السطر اللي بالموقع.
