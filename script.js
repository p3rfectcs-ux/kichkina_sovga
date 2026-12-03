
document.addEventListener("DOMContentLoaded", function () {

    // Barcha sahifalar
    const pages = {
        1: document.getElementById("page-1"),
        2: document.getElementById("page-2"),
        3: document.getElementById("page-3"),
        4: document.getElementById("page-4"),
        5: document.getElementById("page-5")
    };

    // Sahifalarni almashtirish
    function showPage(pageNumber) {

        const selectedPage = pages[pageNumber];

        if (!selectedPage) {
            console.error("Sahifa topilmadi:", pageNumber);
            return;
        }

        // Barcha sahifalarni yashirish
        Object.values(pages).forEach(function (page) {
            if (page) {
                page.classList.add("hidden");
            }
        });

        // Tanlangan sahifani ochish
        selectedPage.classList.remove("hidden");

        // Sahifaning boshiga qaytish
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    // Tugmalarni bog‘lash
    const navigation = [
        ["open-gift", 2],
        ["next-page", 3],
        ["next-to-letter", 4],
        ["next-to-final", 5]
    ];

    navigation.forEach(function ([buttonId, pageNumber]) {

        const button = document.getElementById(buttonId);

        if (!button) {
            console.error("Tugma topilmadi:", buttonId);
            return;
        }

        button.addEventListener("click", function () {
            showPage(pageNumber);
        });

    });

});
