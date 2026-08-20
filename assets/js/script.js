document.addEventListener('DOMContentLoaded', function() {
    const socialIcons = document.querySelectorAll('.social-icon');

    socialIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            console.log('Social login clicked');
        });
    });

    const signupBtn = document.querySelector('.signup-btn');
    signupBtn.addEventListener('click', function() {
        console.log('Sign up button clicked');
    });
});

