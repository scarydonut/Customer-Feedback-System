const starsContainer = document.getElementById('stars');
const stars = [...document.querySelectorAll('.star')];
const form = document.getElementById('feedbackform');
const confirmation = document.getElementById('confirmation');
let selectedRating = 0;

starsContainer.addEventListener('click', (e) => {
    if (!e.target.classList.contains('star')) return;
    selectedRating = Number(e.target.dataset.value);
    updateStars(selectedRating);
});

starsContainer.addEventListener('mouseover', (e) => {
    if (!e.target.classList.contains('star')) return;
    const hoverRating = Number(e.target.dataset.value);
    updateStars(hoverRating);
});

starsContainer.addEventListener('mouseout', () => {
    updateStars(selectedRating);
});

function updateStars(rating) {
    stars.forEach((star, i) => {
        const active = i < rating;
        star.classList.toggle('active', active);
        star.textContent = active ? '★' : '☆';
    });
}

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message || selectedRating === 0) {
        alert('Please fill all fields and select a rating.');
        return;
    }

    const feedback = {
        name,
        email,
        rating: selectedRating,
        message,
        date: new Date().toLocaleString()
    };

    const feedbacks = JSON.parse(localStorage.getItem('feedbacks')) || [];
    feedbacks.push(feedback);
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks));

    confirmation.textContent = 'Thank you for your feedback!';
    form.reset();
    selectedRating = 0;
    updateStars(0);
});