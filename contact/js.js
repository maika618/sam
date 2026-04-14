document.addEventListener("DOMContentLoaded", function() {
    // 1. スクロールアニメーション（さっきのやつ）
    const targets = document.querySelectorAll('.container, .pricing-item');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.1 });
    targets.forEach(target => observer.observe(target));

    // 2. お問い合わせフォームのバリデーション
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            let hasError = false;
            
            // 必須項目（required属性がついているもの）をすべて取得
            const requiredInputs = form.querySelectorAll('[required]');
            
            requiredInputs.forEach(input => {
                const errorDiv = input.nextElementSibling; // 入力欄の次の <div class="error">
                
                // エラー表示を一旦リセット
                input.style.borderColor = "";
                if (errorDiv) errorDiv.textContent = "";

                // 未入力チェック
                if (!input.value.trim()) {
                    showError(input, "この項目は必須です");
                    hasError = true;
                } 
                // メールアドレスの形式チェック
                else if (input.type === 'email' && !validateEmail(input.value)) {
                    showError(input, "正しいメールアドレスの形式で入力してください");
                    hasError = true;
                }
            });

            if (hasError) {
                e.preventDefault(); // エラーがあれば送信を止める
                // 最初のエラー項目までスムーズにスクロール
                const firstError = form.querySelector('.error:not(:empty)');
                if (firstError) {
                    firstError.parentElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        });
    }

    // エラーを表示する共通関数
    function showError(input, message) {
        input.style.borderColor = "#ff6b6b"; // 枠を赤くする
        const errorDiv = input.nextElementSibling;
        if (errorDiv && errorDiv.classList.contains('error')) {
            errorDiv.textContent = message;
        }
    }

    // メール形式チェック用関数
    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
});