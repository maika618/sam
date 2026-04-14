document.addEventListener("DOMContentLoaded", function() {
    const targets = document.querySelectorAll('.container, .pricing-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, {
        threshold: 0.1 // 10%見えたら実行
    });

    targets.forEach(target => {
        observer.observe(target);
    });
});