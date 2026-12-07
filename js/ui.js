// UI kecil: textarea otomatis menyesuaikan tinggi saat diketik.
document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("textarea").forEach(function (area) {
        function fit() {
            area.style.height = "auto";
            area.style.height = Math.min(area.scrollHeight + 2, 320) + "px";
        }
        area.addEventListener("input", fit);
        fit();
    });
});
