// Mobile Menu Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', function() {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scroll to sections
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
}

// Appointment Form Handler
const appointmentForm = document.getElementById('appointmentForm');
appointmentForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const patientName = document.getElementById('patientName').value;
    const patientEmail = document.getElementById('patientEmail').value;
    const patientPhone = document.getElementById('patientPhone').value;
    const patientAge = document.getElementById('patientAge').value;
    const doctorSelect = document.getElementById('doctorSelect').value;
    const appointmentDate = document.getElementById('appointmentDate').value;
    const appointmentTime = document.getElementById('appointmentTime').value;
    const symptoms = document.getElementById('symptoms').value;
    const message = document.getElementById('message').value;

    // Validate form
    if (!patientName || !patientEmail || !patientPhone || !patientAge || !doctorSelect || !appointmentDate || !appointmentTime || !symptoms) {
        alert('Please fill in all required fields!');
        return;
    }

    // Validate date (should be in future)
    const selectedDate = new Date(appointmentDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        alert('Please select a future date!');
        return;
    }

    // Validate age
    if (patientAge < 1 || patientAge > 120) {
        alert('Please enter a valid age!');
        return;
    }

    // Validate time
    if (appointmentTime < '09:00' || appointmentTime > '18:00') {
        alert('Please select a time between 9:00 AM and 6:00 PM!');
        return;
    }

    // Store appointment data (in real app, send to server)
    const appointmentData = {
        patientName,
        patientEmail,
        patientPhone,
        patientAge,
        doctorSelect,
        appointmentDate,
        appointmentTime,
        symptoms,
        message,
        bookingId: 'APT-' + Date.now()
    };

    console.log('Appointment Data:', appointmentData);

    // Show success message
    showSuccessModal(`Your appointment with ${doctorSelect} has been booked successfully! Booking ID: ${appointmentData.bookingId}`);

    // Reset form
    appointmentForm.reset();

    // In a real application, you would send this data to a server
    // Example:
    // fetch('/api/appointments', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(appointmentData)
    // }).then(response => response.json())
    //   .then(data => showSuccessModal('Appointment booked!'))
    //   .catch(error => alert('Error booking appointment!'));
});

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const contactName = document.getElementById('contactName').value;
    const contactEmail = document.getElementById('contactEmail').value;
    const contactSubject = document.getElementById('contactSubject').value;
    const contactMessage = document.getElementById('contactMessage').value;

    // Validate form
    if (!contactName || !contactEmail || !contactSubject || !contactMessage) {
        alert('Please fill in all fields!');
        return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(contactEmail)) {
        alert('Please enter a valid email address!');
        return;
    }

    // Store contact data
    const contactData = {
        contactName,
        contactEmail,
        contactSubject,
        contactMessage,
        timestamp: new Date().toISOString()
    };

    console.log('Contact Data:', contactData);

    // Show success message
    showSuccessModal('Thank you for contacting us! We will get back to you soon.');

    // Reset form
    contactForm.reset();

    // In a real application:
    // fetch('/api/contact', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(contactData)
    // }).then(response => response.json())
    //   .then(data => showSuccessModal('Message sent successfully!'))
    //   .catch(error => alert('Error sending message!'));
});

// Modal Functions
function showSuccessModal(message = 'Operation successful!') {
    const modal = document.getElementById('successModal');
    const modalMessage = document.getElementById('modalMessage');
    modalMessage.textContent = message;
    modal.style.display = 'block';
}

function closeModal() {
    const modal = document.getElementById('successModal');
    modal.style.display = 'none';
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('successModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Set minimum date for appointment booking (today)
document.addEventListener('DOMContentLoaded', function() {
    const appointmentDateInput = document.getElementById('appointmentDate');
    
    // Set minimum date to today
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    appointmentDateInput.min = `${year}-${month}-${day}`;
    
    // Set default time to 10:00 AM
    document.getElementById('appointmentTime').value = '10:00';
});

// Add some animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe service cards and doctor cards for animation
const cards = document.querySelectorAll('.service-card, .doctor-card, .stat-card');
cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.animationDelay = `${index * 0.1}s`;
    observer.observe(card);
});

// Add scroll event for navbar background
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
});

// Form input validation feedback
document.querySelectorAll('.form-group input, .form-group textarea, .form-group select').forEach(input => {
    input.addEventListener('blur', function() {
        if (this.hasAttribute('required') && this.value.trim() === '') {
            this.style.borderColor = '#ef4444';
        } else {
            this.style.borderColor = '#e5e7eb';
        }
    });

    input.addEventListener('focus', function() {
        this.style.borderColor = '#1e40af';
    });
});

// Phone number formatting
document.getElementById('patientPhone').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 10) {
        value = value.slice(0, 10);
    }
    e.target.value = value;
});

document.getElementById('contactEmail').addEventListener('change', function() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.value)) {
        this.style.borderColor = '#ef4444';
    } else {
        this.style.borderColor = '#e5e7eb';
    }
});

// Active nav link highlight
window.addEventListener('scroll', function() {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = '#f59e0b';
        } else {
            link.style.color = 'white';
        }
    });
});

// Print/Download appointment confirmation
function printAppointment() {
    const modal = document.getElementById('successModal');
    if (modal.style.display !== 'none') {
        window.print();
    }
}

// Initialize page
console.log('Hospital Management System initialized successfully!');
