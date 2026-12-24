(function () {
  var f = document.getElementById('khatma');
  if (!f) return;
  var out = document.getElementById('khatma-out');
  function v(id) { return parseFloat((document.getElementById(id) || {}).value); }
  function num(id, d) { var x = v(id); return isNaN(x) ? d : x; }
  function fmt(x) { return Math.round(x * 10) / 10; }

  function calc() {
    var total = num('k-total', 604);
    var days = num('k-days', 30);
    var today = num('k-today', 1);
    var done = num('k-done', 0);
    if (total <= 0 || days <= 0 || today < 1) { out.innerHTML = '<p class="small">عمر الخانات بالأرقام.</p>'; return; }
    var perDay = Math.ceil(total / days);
    var elapsed = Math.min(today - 1, days);
    var should = Math.min(total, elapsed * perDay);
    var diff = done - should;
    var left = Math.max(0, total - done);
    var daysLeft = Math.max(1, days - elapsed);

    var status;
    if (diff === 0) { status = 'راك متعادل مع الخطة.'; }
    else if (diff > 0) { status = 'راك قدام بـ ' + fmt(diff) + ' صفحة.'; }
    else { status = 'راك مورا بـ ' + fmt(-diff) + ' صفحة.'; }

    var catchUp = '';
    if (diff < 0 && daysLeft > 0) {
      var extra = Math.ceil((-diff) / daysLeft);
      catchUp = 'بدل ما تضاعف يوم واحد، زيد ' + extra + ' صفحة كل يوم على مدى ' + daysLeft + ' يوم.';
    } else if (diff < 0) {
      catchUp = 'الأيام كملو. بدا خطة جديدة بالصفحات اللي بقاو: ' + fmt(left) + ' صفحة.';
    } else {
      catchUp = 'الوتيرة الحالية كافية. باقي ليك ' + fmt(left) + ' صفحة ف' + daysLeft + ' يوم.';
    }

    var rows = [
      ['الواجب اليومي', perDay + ' صفحة'],
      ['المفروض تكون وصلت لليوم ' + today, should + ' صفحة'],
      ['اللي قرأتي', done + ' صفحة'],
      ['الحالة', status],
      ['باقي فالمصحف', fmt(left) + ' صفحة'],
      ['باقي من الأيام', daysLeft + ' يوم'],
      ['كيفاش تلحق', catchUp]
    ];
    var html = '<table class="table-wrap"><tbody>';
    for (var i = 0; i < rows.length; i++) html += '<tr><th scope="row">' + rows[i][0] + '</th><td>' + rows[i][1] + '</td></tr>';
    html += '</tbody></table>';
    html += '<p class="small">الحساب كله من الأرقام اللي دخلتي. 604 هي صفحات المصحف المدني المعتاد — بدّلها بمصحفك إلا كان مختلف.</p>';
    out.innerHTML = html;
  }

  f.addEventListener('input', calc);
  f.addEventListener('submit', function (e) { e.preventDefault(); calc(); });
  calc();
})();
