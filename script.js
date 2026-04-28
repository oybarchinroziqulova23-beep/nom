document.querySelectorAll('a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        // Agar link '#' bo'lsa, sahifa tepaga sakrab ketmasligi uchun
        if (this.getAttribute('href') === '#') {
            e.preventDefault();
            alert("Ushbu havola hozircha bo'sh. Iltimos, o'z manzilingizni kiriting!");
        }
    });
});

// Loyihalar ustiga borganda kichik animatsiya (hover effekti CSSda bor, JSda qo'shimcha logic qo'shish mumkin)
console.log("Portfolio muvaffaqiyatli yuklandi!");