/* Green Tani — data bersama antara halaman pelanggan dan admin (localStorage).
   Satu sumber data: produk & stok, riwayat stok, dan pesanan. */
(function () {
    'use strict';

    var KEYS = {
        products: 'greentani_products_v3',
        oldProducts: 'greentani_products_v2', // katalog 6 produk lama, harga & stoknya dibawa ke v3
        history: 'greentani_stock_history_v1',
        orders: 'greentani_orders_v1',
        oldOrders: 'mothernature_pesanan' // format lama, otomatis dimigrasikan
    };

    // Satu baris = satu produk. Urutan menentukan warna kemasan (lihat js/kemasan.js).
    // mk(id, jenis, fungsi, nama, [merek, judul, angka besar, satuan, subjudul], harga/kg, stok,
    //    pengertian, fungsi, [[unsur, kadar], ...], [keunggulan, ...])
    function mk(id, jenis, fungsi, name, k, price, stock, desc, fungsiTxt, hara, unggul) {
        return { id: id, name: name, category: 'Pupuk ' + jenis, jenis: jenis, fungsi: fungsi, unit: 'kg', price: price, stock: stock,
            description: desc, kemasan: { b: k[0], t: k[1], big: k[2], u: k[3], sub: k[4] },
            info: { fungsi: fungsiTxt, hara: hara, unggul: unggul } };
    }
    var N = 'Nitrogen (N)', P = 'Fosfat (P₂O₅)', K = 'Kalium (K₂O)', S = 'Sulfur (S)', MG = 'Magnesium (MgO)';
    var SEED = [
        mk('GT002', 'Tunggal', 'Daun', 'Pupuk Natur Urea', ['Natur', 'Urea', '46', '%', 'Nitrogen (N)'], 120000, 200,
            'Pupuk nitrogen tunggal berbentuk butiran dengan kadar N tinggi, mudah larut dan cepat diserap tanaman.',
            'Memacu pertumbuhan daun, batang dan tunas baru serta membuat daun lebih hijau.',
            [[N, '46%']], ['Kadar nitrogen sangat tinggi, hemat dosis', 'Cepat larut, respon tanaman terlihat dalam beberapa hari', 'Cocok untuk padi, jagung dan sayuran daun']),
        mk('GT007', 'Tunggal', 'Daun', 'Pupuk Natur ZA', ['Natur', 'ZA', '21', '%', 'Nitrogen (N) · Sulfur 24%'], 60000, 300,
            'Pupuk amonium sulfat yang menyediakan nitrogen sekaligus sulfur dalam satu butir.',
            'Menyuburkan daun serta membantu pembentukan protein dan klorofil; sulfur memperbaiki mutu hasil.',
            [[N, '21%'], [S, '24%']], ['Dua unsur sekaligus: N dan S', 'Nitrogen tidak mudah menguap', 'Baik untuk tanah yang kekurangan sulfur']),
        mk('GT008', 'Tunggal', 'Daun', 'Pupuk Natur Magnesium Sulfat', ['Natur', 'Magnesium Sulfat', '16', '%', 'MgO · Sulfur (S) 13%'], 70000, 250,
            'Pupuk sumber magnesium dan sulfur yang mudah larut, bisa ditabur maupun disemprot.',
            'Magnesium adalah inti klorofil, sehingga daun tetap hijau dan fotosintesis berjalan lancar.',
            [[MG, '16%'], [S, '13%']], ['Mengatasi daun menguning di antara tulang daun', 'Larut sempurna dalam air', 'Cocok untuk sawit, kakao dan sayuran']),
        mk('GT009', 'Tunggal', 'Daun', 'Pupuk Natur Besi (Fe)', ['Natur', 'Besi (Fe)', '13', '%', 'Besi (Fe)'], 95000, 150,
            'Pupuk mikro sumber unsur besi (Fe) berkadar 13% yang mudah larut.',
            'Membantu pembentukan klorofil dan mencegah daun muda pucat kekuningan (klorosis).',
            [['Besi (Fe)', '13%']], ['Dosis kecil, hasil nyata', 'Bisa disemprot ke daun atau dikocor', 'Efektif di tanah berkapur']),
        mk('GT010', 'Tunggal', 'Akar', 'Pupuk Natur SP-36', ['Natur', 'SP-36', '36', '%', 'Fosfor (P₂O₅)'], 65000, 400,
            'Pupuk fosfat tunggal berbentuk butiran dengan kadar P₂O₅ 36%.',
            'Merangsang pertumbuhan akar, memperkuat batang dan mempercepat pemasakan biji.',
            [[P, '36%']], ['Ideal sebagai pupuk dasar saat tanam', 'Butiran tidak mudah menggumpal', 'Tanaman muda lebih kuat dan tahan']),
        mk('GT011', 'Tunggal', 'Buah', 'Pupuk Natur KCl', ['Natur', 'KCl', '60', '%', 'Kalium (K₂O)'], 80000, 350,
            'Pupuk kalium klorida (MOP) dengan kadar K₂O 60%.',
            'Memperbesar dan memperberat buah, menambah rasa manis serta ketahanan terhadap kekeringan dan penyakit.',
            [[K, '60%']], ['Kalium tinggi, hemat dosis', 'Batang lebih kokoh, tidak mudah rebah', 'Cocok untuk sawit, kelapa dan padi']),
        mk('GT012', 'Tunggal', 'Buah', 'Pupuk Natur Kalium Sulfat (ZK)', ['Natur', 'Kalium Sulfat (ZK)', '50', '%', 'Kalium (K₂O) · Sulfur 17%'], 130000, 180,
            'Pupuk kalium sulfat rendah klorida, aman untuk tanaman yang peka terhadap klor.',
            'Meningkatkan ukuran, warna, aroma dan daya simpan buah serta umbi.',
            [[K, '50%'], [S, '17%']], ['Rendah klorida, aman untuk tembakau, kentang dan buah', 'Bonus sulfur 17%', 'Mutu hasil panen lebih baik']),
        mk('GT006', 'Tunggal', 'Buah', 'Pupuk Natur Zinc', ['Natur', 'Zinc', '22', '%', 'Zinc (Zn)'], 110000, 120,
            'Pupuk mikro granul sumber seng (Zn) berkadar 22%.',
            'Membantu pembentukan hormon tumbuh serta memperbaiki aroma dan tekstur buah, sayur dan umbi.',
            [['Zinc (Zn)', '22%']], ['Butiran mudah ditabur dan tidak menggumpal', 'Mencegah daun kecil dan pertumbuhan kerdil', 'Kualitas buah lebih baik']),
        mk('GT013', 'Tunggal', 'Bunga', 'Pupuk Natur Boron', ['Natur', 'Boron', '17', '%', 'Boron (B)'], 100000, 150,
            'Pupuk mikro sumber unsur boron (B) berkadar 17% yang mudah larut.',
            'Memperkuat bunga dan serbuk sari sehingga bunga tidak mudah rontok dan pembuahan lebih sempurna.',
            [['Boron (B)', '17%']], ['Mengurangi bunga dan buah muda gugur', 'Mencegah buah pecah atau cacat', 'Dosis rendah, efisien']),
        mk('GT001', 'Majemuk', 'Buah', 'Pupuk Natur T16', ['Natur', 'T16', 'NPK', '', 'Pupuk Majemuk Lengkap'], 85000, 500,
            'Pupuk majemuk granular lengkap dengan unsur mikro (TE) seimbang yang mudah diserap.',
            'Menunjang pembungaan dan pembuahan agar buah lebat dan tahan lama.',
            [[N, '16%'], [P, '16%'], [K, '16%'], ['Unsur mikro (TE)', 'Ada']], ['Hara makro dan mikro dalam satu butir', 'Pelepasan hara merata', 'Cocok untuk tanaman buah dan perkebunan']),
        mk('GT005', 'Majemuk', 'Buah', 'Pupuk N-Multi CRF +', ['N-Multi', 'CRF +', 'CRF', '', 'Controlled Release Fertilizer'], 110000, 0,
            'Pupuk majemuk lepas terkendali (Controlled Release Fertilizer) yang melepaskan hara bertahap sesuai kebutuhan tanaman.',
            'Menyediakan kalium dan hara lain secara stabil untuk pembesaran buah dalam jangka panjang.',
            [[N, '15%'], [P, '5%'], [K, '25%']], ['Sekali aplikasi untuk waktu lama', 'Hara tidak mudah hilang tercuci hujan', 'Hemat tenaga dan biaya']),
        mk('GT014', 'Majemuk', 'Buah', 'Pupuk Natur NPK 13-6-27 + 4MgO', ['Natur', 'NPK', '13-6-27', '', 'NPK + 4MgO'], 95000, 300,
            'Pupuk NPK berkalium tinggi dengan tambahan magnesium.',
            'Mendukung fase pembuahan: buah lebih besar, padat dan berwarna menarik.',
            [[N, '13%'], [P, '6%'], [K, '27%'], [MG, '4%']], ['Kalium tinggi untuk fase generatif', 'MgO menjaga daun tetap hijau saat berbuah', 'Cocok untuk sawit, kakao dan tanaman buah']),
        mk('GT015', 'Majemuk', 'Buah', 'Pupuk Natur Daun 10-10-40', ['Natur', 'Daun', '10-10-40', '', 'NPK Daun'], 125000, 150,
            'Pupuk daun larut air berkalium tinggi yang diaplikasikan dengan cara disemprot.',
            'Mempercepat pemasakan serta meningkatkan bobot, rasa manis dan warna buah.',
            [[N, '10%'], [P, '10%'], [K, '40%']], ['Langsung diserap lewat daun', 'Larut sempurna, tidak menyumbat sprayer', 'Ideal menjelang panen']),
        mk('GT016', 'Majemuk', 'Buah', 'Pupuk Natur KNO₃ 13-46', ['Natur', 'KNO₃', '13-46', '', 'Kalium Nitrat'], 130000, 200,
            'Pupuk kalium nitrat yang larut sempurna, berisi nitrogen nitrat dan kalium tinggi.',
            'Membesarkan buah serta meningkatkan kualitas dan ketahanan tanaman terhadap stres.',
            [[N, '13%'], [K, '46%']], ['Bebas klorida', 'Cocok untuk fertigasi dan semprot', 'Nitrogen langsung tersedia bagi tanaman']),
        mk('GT004', 'Majemuk', 'Daun', 'Pupuk Naturfast Powder', ['Naturfast', 'Powder', 'FAST', '', 'Pupuk Larut Cepat'], 90000, 12,
            'Pupuk serbuk halus larut cepat yang diperkaya unsur mikro sehingga nutrisi tersedia dengan cepat.',
            'Memacu pertumbuhan daun dan tunas baru; cocok untuk pemupukan harian skala kecil.',
            [[N, '25%'], [P, '10%'], [K, '10%'], ['Unsur mikro (TE)', 'Ada']], ['Reaksi cepat di tanah dan tanaman', 'Mudah dilarutkan untuk kocor atau semprot', 'Diperkaya unsur mikro']),
        mk('GT017', 'Majemuk', 'Daun', 'Pupuk Natur NPK 20-10-10', ['Natur', 'NPK', '20-10-10', '', 'Nitrogen · Fosfor · Kalium'], 75000, 400,
            'Pupuk NPK bernitrogen tinggi untuk fase pertumbuhan awal.',
            'Mempercepat pertumbuhan daun, batang dan anakan pada fase vegetatif.',
            [[N, '20%'], [P, '10%'], [K, '10%']], ['Nitrogen dominan untuk fase vegetatif', 'Tetap dilengkapi fosfor dan kalium', 'Cocok untuk sayuran daun dan tanaman muda']),
        mk('GT018', 'Majemuk', 'Daun', 'Pupuk Natur Daun 20-20-20', ['Natur', 'Daun', '20-20-20', '', 'NPK Seimbang'], 120000, 200,
            'Pupuk daun larut air dengan kandungan NPK seimbang.',
            'Menjaga pertumbuhan daun tetap sehat dan seimbang di semua fase.',
            [[N, '20%'], [P, '20%'], [K, '20%']], ['Formula seimbang, serbaguna', 'Larut sempurna dalam air', 'Aman dari persemaian hingga tanaman dewasa']),
        mk('GT019', 'Majemuk', 'Daun', 'Pupuk Natur Daun 32-10-10', ['Natur', 'Daun', '32-10-10', '', 'NPK Daun'], 120000, 200,
            'Pupuk daun larut air bernitrogen sangat tinggi.',
            'Memacu tunas dan daun baru serta memulihkan tanaman setelah panen atau pemangkasan.',
            [[N, '32%'], [P, '10%'], [K, '10%']], ['Nitrogen 32% untuk respon cepat', 'Daun lebih lebat dan hijau', 'Cocok untuk tanaman hias dan sayur daun']),
        mk('GT020', 'Majemuk', 'Daun', 'Pupuk Natur Mikro Mix', ['Natur', 'Mikro Mix', 'MIKRO', '', 'Fe · Mn · Zn · Cu · B · Mo'], 140000, 100,
            'Campuran unsur hara mikro lengkap dalam satu kemasan.',
            'Melengkapi kebutuhan unsur mikro agar daun tidak pucat, belang atau keriting.',
            [['Besi (Fe)', '4%'], ['Mangan (Mn)', '3%'], ['Zinc (Zn)', '1,5%'], ['Tembaga (Cu)', '1%'], ['Boron (B)', '0,5%'], ['Molibdenum (Mo)', '0,05%']],
            ['Enam unsur mikro sekaligus', 'Mencegah gejala kekurangan unsur mikro', 'Dosis kecil, hemat']),
        mk('GT021', 'Majemuk', 'Bunga', 'Pupuk Natur NPK 10-26-26', ['Natur', 'NPK', '10-26-26', '', 'Nitrogen · Fosfor · Kalium'], 85000, 300,
            'Pupuk NPK berfosfor dan berkalium tinggi untuk fase generatif.',
            'Merangsang pembentukan bunga, memperkuat akar dan menyiapkan tanaman untuk berbuah.',
            [[N, '10%'], [P, '26%'], [K, '26%']], ['Fosfor dan kalium tinggi', 'Bunga muncul lebih serempak', 'Cocok untuk cabai, tomat dan tanaman buah']),
        mk('GT022', 'Majemuk', 'Bunga', 'Pupuk Natur Daun 10-55-10', ['Natur', 'Daun', '10-55-10', '', 'NPK Daun'], 125000, 150,
            'Pupuk daun larut air berfosfor sangat tinggi.',
            'Mempercepat munculnya bunga dan mengurangi kerontokan bunga.',
            [[N, '10%'], [P, '55%'], [K, '10%']], ['Fosfor 55% untuk merangsang bunga', 'Langsung diserap lewat daun', 'Larut sempurna dalam air']),
        mk('GT023', 'Majemuk', 'Bunga', 'Pupuk Natur MKP 52-34', ['Natur', 'MKP', '52-34', '', 'Mono Kalium Fosfat'], 140000, 120,
            'Pupuk mono kalium fosfat yang larut sempurna dan bebas nitrogen.',
            'Memicu pembungaan dan pembentukan buah tanpa memicu pertumbuhan daun berlebih.',
            [[P, '52%'], [K, '34%']], ['Bebas nitrogen, pas untuk fase generatif', 'Kemurnian tinggi', 'Aman dicampur dengan banyak pupuk lain']),
        mk('GT024', 'Majemuk', 'Akar', 'Pupuk Natur DAP 18-46', ['Natur', 'DAP', '18-46', '', 'Diamonium Fosfat'], 90000, 350,
            'Pupuk diamonium fosfat berbentuk butiran, sumber fosfor dan nitrogen.',
            'Merangsang perakaran yang kuat dan pertumbuhan awal tanaman.',
            [[N, '18%'], [P, '46%']], ['Pupuk dasar ideal saat tanam', 'Kombinasi nitrogen dan fosfor', 'Butiran keras, mudah ditabur']),
        mk('GT025', 'Majemuk', 'Umbi', 'Pupuk Natur NPK 12-12-17 + 2MgO', ['Natur', 'NPK', '12-12-17', '', 'NPK + 2MgO'], 90000, 250,
            'Pupuk NPK berkalium tinggi dengan tambahan magnesium untuk tanaman umbi.',
            'Membantu pembentukan dan pembesaran umbi serta meningkatkan kandungan pati.',
            [[N, '12%'], [P, '12%'], [K, '17%'], [MG, '2%']], ['Formula untuk kentang, bawang dan singkong', 'Tambahan magnesium', 'Umbi lebih berat dan tahan simpan']),
        mk('GT003', 'Majemuk', 'Umum', 'Pupuk Naturstar 16-20s', ['Naturstar', '', '16-20s', '', 'Pupuk Serbaguna'], 45000, 800,
            'Pupuk kristal dengan kandungan nitrogen, fosfat dan sulfur yang lengkap.',
            'Memelihara kesuburan dan pertumbuhan tanaman secara menyeluruh, dari akar hingga daun.',
            [[N, '16%'], [P, '20%'], [S, '13%']], ['Serbaguna untuk banyak jenis tanaman', 'Tambahan sulfur', 'Mudah larut']),
        mk('GT026', 'Majemuk', 'Umum', 'Pupuk Natur NPK 16-16-16', ['Natur', 'NPK', '16-16-16', '', 'Nitrogen · Fosfor · Kalium'], 80000, 500,
            'Pupuk NPK seimbang untuk semua fase pertumbuhan.',
            'Menyediakan nitrogen, fosfor dan kalium seimbang untuk daun, akar dan buah.',
            [[N, '16%'], [P, '16%'], [K, '16%']], ['Serbaguna untuk semua fase', 'Kandungan merata di tiap butir', 'Cocok untuk tanaman pangan, sayur dan perkebunan'])
    ];
    SEED.forEach(function (p, i) { p.kemasan.i = i; });
    var FUNGSI = ['Daun', 'Akar', 'Buah', 'Bunga', 'Umbi', 'Umum'];

    // ── util penyimpanan ──
    function read(key, fallback) {
        try {
            var x = JSON.parse(localStorage.getItem(key));
            return Array.isArray(x) ? x : fallback;
        } catch (e) { return fallback; }
    }
    function write(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); return true; }
        catch (e) { return false; }
    }
    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function rupiah(n) { return 'Rp ' + Number(n || 0).toLocaleString('id-ID'); }
    function todayISO() {
        var d = new Date();
        var m = String(d.getMonth() + 1).padStart(2, '0');
        var day = String(d.getDate()).padStart(2, '0');
        return d.getFullYear() + '-' + m + '-' + day;
    }

    // ── produk & stok ──
    // Lengkapi data produk: produk bawaan selalu memakai kemasan & info terbaru dari SEED,
    // produk tambahan admin mendapat jenis/fungsi bawaan.
    function complete(p) {
        var s = SEED.filter(function (x) { return x.id === p.id; })[0];
        if (s) { p.kemasan = s.kemasan; p.info = s.info; if (!p.fungsi) p.fungsi = s.fungsi; }
        p.jenis = /tunggal/i.test(p.category || '') ? 'Tunggal' : 'Majemuk';
        if (FUNGSI.indexOf(p.fungsi) === -1) p.fungsi = 'Umum';
        return p;
    }
    function products() {
        var x = read(KEYS.products, null);
        if (!x || !x.length) {
            x = SEED.map(function (p) { return JSON.parse(JSON.stringify(p)); });
            // Bawa harga & stok dari katalog lama, dan produk yang dulu ditambah admin.
            read(KEYS.oldProducts, []).forEach(function (o) {
                var m = x.filter(function (p) { return p.id === o.id; })[0];
                if (m) { m.price = Number(o.price); m.stock = Number(o.stock); }
                else x.push({ id: o.id, name: o.name, category: 'Pupuk Majemuk', fungsi: 'Umum', unit: o.unit || 'kg', price: Number(o.price), stock: Number(o.stock), description: o.description || '' });
            });
            write(KEYS.products, x);
        }
        return x.map(complete);
    }
    function saveProducts(list) { return write(KEYS.products, list); }
    function findProduct(id) {
        return products().filter(function (p) { return p.id === id; })[0] || null;
    }
    // [label, kelas] — kelas: available | low | out
    function stockStatus(p) {
        var s = Number(p.stock);
        if (s <= 0) return ['Habis', 'out'];
        if (s <= 20) return ['Menipis', 'low'];
        return ['Tersedia', 'available'];
    }

    // ── riwayat stok (dibaca juga oleh admin gudang) ──
    function addHistory(p, delta, reason) {
        var h = read(KEYS.history, []);
        h.unshift({ time: new Date().toLocaleString('id-ID'), ts: Date.now(), id: p.id, name: p.name, delta: delta, unit: p.unit, reason: reason, type: 'order', by: 'Sistem (pesanan)' });
        write(KEYS.history, h.slice(0, 100));
    }

    // Kurangi stok untuk sebuah pesanan. Return false bila stok tidak cukup.
    function reserveStock(order, reason) {
        var ps = products();
        var p = ps.filter(function (x) { return x.id === order.produkId; })[0];
        var qty = Number(order.jumlah);
        if (!p || !(qty > 0) || Number(p.stock) < qty) return false;
        p.stock = Number(p.stock) - qty;
        saveProducts(ps);
        addHistory(p, -qty, reason || ('Pesanan ' + order.id));
        order.stokDipotong = true;
        return true;
    }
    // Kembalikan stok pesanan (dibatalkan / diubah / dihapus).
    function releaseStock(order, reason) {
        if (!order.stokDipotong) return;
        var ps = products();
        var p = ps.filter(function (x) { return x.id === order.produkId; })[0];
        order.stokDipotong = false;
        if (!p) return;
        var qty = Number(order.jumlah);
        p.stock = Number(p.stock) + qty;
        saveProducts(ps);
        addHistory(p, qty, reason || ('Pesanan ' + order.id + ' dikembalikan'));
    }
    // Dipakai admin saat mengubah status pesanan. Mengatur stok otomatis.
    function applyStatus(order, newStatus) {
        if (!order.produkId) return { ok: true }; // pesanan demo tanpa produk
        if (newStatus === 'Dibatalkan') {
            releaseStock(order, 'Pesanan ' + order.id + ' dibatalkan');
            return { ok: true };
        }
        if (!order.stokDipotong && !reserveStock(order, 'Pesanan ' + order.id + ' diaktifkan kembali')) {
            return { ok: false, msg: 'Stok tidak cukup untuk mengaktifkan kembali pesanan ini.' };
        }
        return { ok: true };
    }

    // ── pesanan ──
    function newOrderId() {
        var d = new Date();
        var ymd = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
        var existing = read(KEYS.orders, []).map(function (o) { return o.id; });
        var id;
        do { id = 'GT-' + ymd + '-' + String(Math.floor(Math.random() * 9000) + 1000); }
        while (existing.indexOf(id) !== -1);
        return id;
    }
    function migrateOldOrders() {
        var old = read(KEYS.oldOrders, null);
        if (!old || !old.length) { try { localStorage.removeItem(KEYS.oldOrders); } catch (e) {} return; }
        var current = read(KEYS.orders, []);
        old.forEach(function (o) {
            var base = String(o.produk || '').split(' — ')[0];
            var match = products().filter(function (p) { return p.name === base; })[0];
            var price = match ? Number(match.price) : 0;
            var qty = Number(o.jumlah) || 0;
            current.push(Object.assign({}, o, {
                id: 'GT-OLD-' + String(o.id),
                produkId: match ? match.id : '',
                produk: base,
                customer: o.nama,
                summary: base + ' × ' + qty + ' kg',
                total: price * qty,
                date: o.tanggal ? new Date(o.tanggal).toLocaleDateString('id-ID') : '',
                status: 'Selesai',
                stokDipotong: false,
                sumber: 'pelanggan',
                ownerEmail: ''
            }));
        });
        write(KEYS.orders, current);
        try { localStorage.removeItem(KEYS.oldOrders); } catch (e) {}
    }
    function orders() {
        migrateOldOrders();
        return read(KEYS.orders, []);
    }
    function saveOrders(list) { return write(KEYS.orders, list); }

    window.GT = {
        KEYS: KEYS, SEED: SEED, FUNGSI: FUNGSI,
        products: products, saveProducts: saveProducts, findProduct: findProduct,
        stockStatus: stockStatus, addHistory: addHistory,
        reserveStock: reserveStock, releaseStock: releaseStock, applyStatus: applyStatus,
        orders: orders, saveOrders: saveOrders, newOrderId: newOrderId,
        esc: esc, rupiah: rupiah, todayISO: todayISO
    };
})();
