// Statutory shares, compulsory portion and inheritance tax. Pure functions, also loaded by docs/calc-test.mjs.
// Sources: §§ 1371, 1924, 1925, 1931, 2303 BGB; §§ 14 to 16, 19 ErbStG.
(function (g) {
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function frac(n, d) { var k = gcd(n, d); return [n / k, d / k]; }
  var LIMITS = [[75000, 7], [300000, 11], [600000, 15], [6000000, 19], [13000000, 23], [26000000, 27], [Infinity, 30]]; // class I

  // status: 'zugewinn' (married, no contract), 'trennung' (married, separation of property), 'ledig'
  function shares(status, kids) {
    var out = [], sp = null, i;
    if (status !== 'ledig') {
      if (kids) sp = status === 'zugewinn' ? [1, 2] : kids === 1 ? [1, 2] : kids === 2 ? [1, 3] : [1, 4];
      else sp = status === 'zugewinn' ? [3, 4] : [1, 2];
      out.push({ who: 'Ehepartner', kind: 'spouse', q: sp, free: 500000 });
    }
    var rest = sp ? [sp[1] - sp[0], sp[1]] : [1, 1];
    if (kids) for (i = 1; i <= kids; i++) out.push({ who: kids > 1 ? 'Kind ' + i : 'Kind', kind: 'child', q: frac(rest[0], rest[1] * kids), free: 400000 });
    else ['Mutter', 'Vater'].forEach(function (n) { out.push({ who: n, kind: 'parent', q: frac(rest[0], rest[1] * 2), free: 100000 }); });
    out.forEach(function (h) {
      // a disinherited spouse in the statutory regime gets half of the share WITHOUT the extra quarter (§ 1371 II), plus equalisation of gains
      var b = h.kind === 'spouse' && status === 'zugewinn' ? (kids ? [1, 4] : [1, 2]) : h.q;
      h.min = frac(b[0], b[1] * 2);
    });
    return out;
  }
  // § 10 I: rounded down to full 100 euro; § 19 III: hardship rule at the bracket edges
  function tax(value, free) {
    var t = Math.floor(Math.max(0, value - free) / 100) * 100, i = 0; if (!t) return 0;
    while (t > LIMITS[i][0]) i++;
    var full = t * LIMITS[i][1] / 100; if (!i) return full;
    return Math.min(full, LIMITS[i - 1][0] * LIMITS[i - 1][1] / 100 + (t - LIMITS[i - 1][0]) / 2);
  }
  g.Estate = { shares: shares, tax: tax };
})(typeof window === 'undefined' ? globalThis : window);
