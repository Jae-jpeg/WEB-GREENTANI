/* Green Tani — gambar kemasan pupuk 50 kg (HTML + SVG, tanpa file gambar).
   Dipakai halaman produk, beranda, dan panel admin (thumbnail).
   GTKemasan.html(produk)  → kemasan lengkap
   GTKemasan.thumb(produk) → kotak kecil warna kemasan + logo */
(function () {
    'use strict';
    var LOGO = '../Gambar/logo-kemasan.png';

    // Warna tiap produk: urutan i (dari katalog) → 5 warna [atas, tengah, bawah, aksen, gelombang]
    function pal(i) {
        var H = function (x, s, l) { return 'hsl(' + Math.round((x + 360) % 360) + ',' + s + '%,' + l + '%)'; };
        if (i == 0) return ['hsl(218,62%,45%)', 'hsl(214,68%,53%)', 'hsl(166,56%,32%)', 'hsl(76,72%,74%)', 'hsl(174,48%,47%)'];
        var h = (215 + i * 137.5) % 360, o = [55, -55, 100, -100, 35, 140, -40, 80, -80, 120][i % 10], h2 = h + o,
            ao = [45, -45, 70, -70, 25][(i * 3) % 5], l = [0, 3, -3, 5, -2][i % 5];
        return [H(h, 64, 50 + l), H(h, 70, 60 + l), H(h2, 56, 38 + l), H(h2 + ao, 88, 86), H(h2, 60, 50 + l)];
    }
    function hashIdx(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 997; return 26 + h; }
    function w(s) { var t = 0; for (var i = 0; i < s.length; i++) { var c = s[i]; t += /[0-9]/.test(c) ? .62 : c == '-' ? .36 : c == '%' ? .5 : .66; } return t; }
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

    // Kemasan untuk produk tambahan admin yang belum punya desain: dibuat dari nama.
    function spec(p) {
        if (p.kemasan) return p.kemasan;
        var nm = String(p.name || 'Produk').replace(/^pupuk\s+/i, '').trim(), parts = nm.split(/\s+/),
            num = nm.match(/\d+(?:-\d+)+/);
        return { b: parts[0], t: parts.slice(1).join(' ').replace(num ? num[0] : '§', '').trim(), big: num ? num[0] : 'NPK', u: '',
            sub: p.jenis === 'Tunggal' ? 'Pupuk Tunggal' : 'Pupuk Majemuk', i: hashIdx(String(p.id || nm)) };
    }

    var LF = 'M0 0C2 -3 7 -3 10 0C7 3 2 3 0 0Z';
    function sp(x, y, r, s) {
        var o = '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + s + ')"><path d="M0 0C9 -4 18 -4 28 0" fill="none" stroke="var(--ac)" stroke-width=".5"/>';
        for (var k = 0; k < 5; k++) {
            var lx = 4 + k * 5, ly = -3.2 * Math.sin(Math.PI * lx / 28);
            o += '<path d="' + LF + '" transform="translate(' + lx + ' ' + ly.toFixed(2) + ') rotate(-55)"/><path d="' + LF + '" transform="translate(' + lx + ' ' + ly.toFixed(2) + ') rotate(55)"/>';
        }
        return o + '<path d="' + LF + '" transform="translate(27 -.4) scale(.9)"/></g>';
    }
    function bl() {
        var s = '';
        [4, 10, 15, 22, 29, 37, 45, 55, 64, 72, 80, 87, 93, 97].forEach(function (x, i) {
            var h = 8 + (i * 7) % 9, d = i % 2 ? 3 : -3;
            s += '<path vector-effect="non-scaling-stroke" d="M' + x + ' 158C' + (x + d / 2) + ' ' + (158 - h * .5) + ' ' + (x + d) + ' ' + (158 - h * .8) + ' ' + (x + d * 1.4) + ' ' + (158 - h) + '"/>';
        });
        return s;
    }
    function big(x, y, r, s) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + s + ')"><path d="M0 0C6 -9 16 -9 24 0C16 9 6 9 0 0Z"/><path d="M0 0L24 0" stroke="#fff" stroke-width=".35" fill="none"/></g>'; }
    var V = ' vector-effect="non-scaling-stroke"';
    var DEC = '<svg class="kb-dc" viewBox="0 0 100 165" preserveAspectRatio="none" fill="none" stroke-linecap="round" aria-hidden="true">' +
        '<g fill="#fff" opacity=".07">' + big(-2, 16, 38, 1.7) + big(102, 14, 142, 1.7) + big(-3, 98, -20, 1.3) + big(103, 102, 200, 1.3) + '</g>' +
        '<g fill="var(--ac)" opacity=".15">' + sp(1, 24, 28, .9) + sp(99, 22, 152, .9) + sp(1, 86, -38, .75) + sp(99, 90, 218, .75) + '</g>' +
        '<g stroke="#fff" opacity=".05"><circle' + V + ' cx="50" cy="26" r="20"/><circle' + V + ' cx="50" cy="26" r="29"/><circle' + V + ' cx="50" cy="26" r="38"/></g>' +
        '<g stroke-width=".9"><path' + V + ' d="M0 32.5C14 30.5 28 26.5 37.5 23" stroke="#fff" opacity=".28"/><path' + V + ' d="M0 42C13 37.5 26 33.5 37 30.3" stroke="var(--ac)" opacity=".3"/>' +
        '<path' + V + ' d="M60 21C75 18.5 90 13.5 100 9.5" stroke="#fff" opacity=".28"/><path' + V + ' d="M62.5 23.5C78 19.5 92 13.5 100 9.5" stroke="var(--ac)" opacity=".3"/></g>' +
        '<g stroke="#fff" opacity=".12" stroke-width=".8">' + [54, 56, 58, 60, 62, 64].map(function (y) { return '<path' + V + ' d="M0 ' + y + 'C30 ' + (y + 2) + ' 70 ' + (y - 2) + ' 100 ' + (y + 1) + '"/>'; }).join('') + '</g>' +
        '<g stroke="#fff" opacity=".09" stroke-width=".8"><path' + V + ' d="M0 98C30 90 60 104 100 124"/><path' + V + ' d="M100 80C70 84 40 98 0 100"/></g>' +
        '<path d="M0 129C18 133 44 130 70 118S92 106 100 103.5L100 165L0 165Z" style="fill:var(--w)" opacity=".8"/>' +
        '<g stroke="var(--ac)" stroke-width="1"><path' + V + ' d="M0 129C18 133 44 130 70 118S92 106 100 103.5" opacity=".7"/><path' + V + ' d="M0 131C18 135 44 132 70 120S92 108 100 105.5" opacity=".28"/><path' + V + ' d="M0 133.5C18 137.5 44 134.5 70 122.5S92 110.5 100 108" opacity=".16"/></g>' +
        '<path d="M0 139.5C22 142 50 136 72 130S92 121 100 118.5L100 165L0 165Z" fill="var(--c3)" opacity=".4"/><path' + V + ' d="M0 139.5C22 142 50 136 72 130S92 121 100 118.5" stroke="var(--ac)" stroke-width="1" opacity=".5"/>' +
        '<path d="M0 150C25 155 55 149 80 143S95 138 100 136L100 165L0 165Z" fill="var(--c3)" opacity=".45"/><path' + V + ' d="M0 150C25 155 55 149 80 143S95 138 100 136" stroke="var(--ac)" stroke-width="1" opacity=".4"/>' +
        '<g stroke="var(--ac)" stroke-width=".9" opacity=".22">' + bl() + '</g></svg>';

    function vars(c) { return '--c1:' + c[0] + ';--c2:' + c[1] + ';--c3:' + c[2] + ';--ac:' + c[3] + ';--w:' + c[4]; }

    function html(p) {
        var d = spec(p), c = pal(d.i || 0), t = p.jenis === 'Tunggal' ? 'TUNGGAL' : 'MAJEMUK',
            full = (d.b + ' ' + d.t).trim(), long = full.length > 13 && d.t, h, kt = 62.5;
        if (long) {
            kt = 59;
            var a = Math.min(9, 72 / (w(d.t) * .95)), b = Math.min(5.5, 72 / (w(d.b) * .95));
            h = '<div class="kb-ab kb-ttl" style="top:73.5cqw;font-size:' + a + 'cqw"><div style="font-size:' + b + 'cqw;color:#fff;line-height:1.1">' + esc(d.b) + '</div><span>' + esc(d.t) + '</span></div>';
        } else {
            var f = Math.min(11.5, 72 / (w(full) * .95));
            h = '<div class="kb-ab kb-ttl" style="top:72.5cqw;font-size:' + f + 'cqw">' + esc(d.b) + (d.t ? ' <span>' + esc(d.t) + '</span>' : '') + '</div>';
        }
        var bs = Math.min(29, 64 / (w(d.big) + (d.u ? .3 : 0)));
        return '<div class="kb-wrap"><div class="kb-bag" role="img" aria-label="Kemasan ' + esc(p.name) + ' 50 kg" style="' + vars(c) + '">' + DEC +
            '<div class="kb-crimp kb-t"></div><img class="kb-logo" src="' + LOGO + '" alt="">' +
            '<div class="kb-ab kb-brand">Green Tani</div><div class="kb-ab kb-kind" style="top:' + kt + 'cqw">PUPUK ' + t + '</div>' + h + '<div class="kb-ab kb-ul"></div>' +
            '<div class="kb-ab kb-big" style="font-size:' + bs + 'cqw">' + esc(d.big) + (d.u ? '<i>' + esc(d.u) + '</i>' : '') + '</div><div class="kb-ab kb-sub">' + esc(d.sub) + '</div>' +
            '<div class="kb-ab kb-net">NETTO <b>50 kg</b></div>' +
            '<div class="kb-ab kb-row"><div class="kb-dt"><div><em>Tgl. Produksi</em>: 07 Des 2026</div><div><em>Masa Edar</em>: 07 Des 2028</div></div><div class="kb-gc"><svg><use href="#kb-gc"/></svg><span>JANGAN<br>DIGANCU</span></div></div>' +
            '<div class="kb-ptts">PT Three Slices</div><div class="kb-crimp kb-b"></div></div></div>';
    }

    function thumb(p) {
        var c = pal(spec(p).i || 0);
        return '<span class="kb-thumb" style="' + vars(c) + '"><img src="' + LOGO + '" alt=""></span>';
    }

    // Definisi SVG bersama (bentuk karung + ikon "jangan digancu"), disisipkan sekali per halaman.
    function defs() {
        if (document.getElementById('kb-defs')) return;
        var d = document.createElement('div');
        d.id = 'kb-defs';
        d.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' +
            '<clipPath id="kb-clip" clipPathUnits="objectBoundingBox"><path d="M0.014,0.004C0.35,-0.002,0.65,-0.002,0.986,0.004C0.997,0.006,1,0.014,1,0.03C0.986,0.3,0.986,0.7,1,0.97C1,0.986,0.997,0.994,0.986,0.996C0.65,1.002,0.35,1.002,0.014,0.996C0.003,0.994,0,0.986,0,0.97C0.014,0.7,0.014,0.3,0,0.03C0,0.014,0.003,0.006,0.014,0.004Z"/></clipPath>' +
            '<symbol id="kb-gc" viewBox="0 0 40 40"><path d="M20 8c4-3 11-1 11 5s-8 6-8 12" stroke="#333" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M23 25l-5 8" stroke="#333" stroke-width="3.6" stroke-linecap="round"/>' +
            '<path d="M6 6L34 34M34 6L6 34" stroke="#d9302b" stroke-width="3.6" stroke-linecap="round"/></symbol></svg>';
        document.body.insertBefore(d, document.body.firstChild);
    }
    if (document.body) defs(); else document.addEventListener('DOMContentLoaded', defs);

    window.GTKemasan = { html: html, thumb: thumb, palette: function (p) { return pal(spec(p).i || 0); } };
})();
