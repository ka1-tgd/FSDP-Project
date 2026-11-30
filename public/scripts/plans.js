
document.addEventListener("DOMContentLoaded", () => {

    // Net Worth tabs
    const tabs = document.querySelectorAll(
        ".net-worth-tabs button"
    );

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {

            tabs.forEach(item => {
                item.classList.remove("active");
            });

            tab.classList.add("active");
        });
    });

    // Group Finance Hub feature buttons
    const features = document.querySelectorAll(
        ".hub-feature"
    );

    features.forEach(button => {
        button.addEventListener("click", () => {

            const feature = button.dataset.feature;

            alert(feature + " will be developed in the next stage.");

        });
    });

});
