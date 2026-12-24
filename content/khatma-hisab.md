---
title: حاسبة الختمة: وين وصلتي وشنو خاصك اليوم
description: دخل صفحات مصحفك وعدد الأيام واليوم اللي فيه، وتعرف الواجب اليومي، واش راك قدام ولا مورا، وكيفاش تلحق بلا ما تضاعف يوم واحد.
slug: khatma-hisab
layout: article
lang: ar
dir: rtl
date: 2026-12-24
updated: 2026-12-24
priority: 0.8
changefreq: monthly
script: assets/khatma.js
---
<p class="lead">الخطة اللي كتفشل هي اللي كتفترض بلي كل نهار بحال صاحبو. هاد الحساب كيعطيك غير ثلاثة أرقام: شحال خاصك فالنهار، فين المفروض تكون اليوم، وشحال باقي ليك. من بعد تقرر نتا.</p>

<form id="khatma" class="card">
<h2>الأرقام ديالك</h2>
<div class="grid">
<label>عدد صفحات المصحف<input id="k-total" type="number" min="1" step="1" value="604" inputmode="numeric"></label>
<label>عدد الأيام ديال الخطة<input id="k-days" type="number" min="1" step="1" value="30" inputmode="numeric"></label>
<label>راك في اليوم رقم<input id="k-today" type="number" min="1" step="1" value="1" inputmode="numeric"></label>
<label>شحال من صفحة قرأتي حتى دابا<input id="k-done" type="number" min="0" step="1" value="0" inputmode="numeric"></label>
</div>
</form>

<div id="khatma-out" class="card" aria-live="polite"></div>

<h2>كيفاش تقرا النتيجة</h2>
<ul>
<li><strong>الواجب اليومي كيتحسب بالقسمة على الأيام</strong>، ماشي على الوقت. الوقت كيتبدل، والعدد واضح.</li>
<li><strong>«المفروض تكون وصلت» هو خط البداية ديال اليوم</strong>، ماشي حساب ديال الذنب. هو غير رقم كيقول ليك فين كاين الخطة اليوم.</li>
<li><strong>التعويض كيتفرق على الأيام اللي باقين</strong>، ماشي كيتكدس في نهار واحد. هادي هي القاعدة اللي كتخلي الخطة تكمّل: نهار صعيب ما كيعنيش نهارين مستحيلين من بعد.</li>
<li><strong>إلا كملو الأيام وما كملتيش</strong>، الحاسبة كتقترح خطة جديدة على الصفحات اللي بقاو، بدل ما تحاول تعاود من الأول.</li>
</ul>

<h2>شنو ما كتعملوش هاد الحاسبة</h2>
<p>ما كتقولش ليك شنو تقرا ولا كيفاش تقرا، وما كتعطي حتى أجر ولا ثواب: هادشي ماشي مكانو فحاسبة. كتحسب غير الأرقام اللي دخلتي، وكتخلي القرار ليك. وإلا بغيت طريقة عملية باش تثبت القراءة فاليوم، شوف <a href="/khitat-quran-yawmiya/">الخطة اليومية لقراءة القرآن</a>.</p>
