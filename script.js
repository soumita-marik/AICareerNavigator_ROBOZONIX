// Career data for the modal
const careerData = {
  'data-scientist': {
    title: 'Data Scientist',
    description: 'Data scientists analyze complex data to help organizations make informed decisions. They use statistical methods, machine learning, and programming to extract insights from data.',
    skills: ['Python', 'R', 'SQL', 'Machine Learning', 'Statistics', 'Data Visualization'],
    requirements: [
      'Bachelor\'s degree in Computer Science, Statistics, or related field',
      'Strong programming skills in Python or R',
      'Experience with machine learning frameworks',
      'Knowledge of statistical analysis and data visualization',
      'Problem-solving and analytical thinking skills'
    ],
    salary: '₹8,00,000 - ₹14,00,000',
    growth: '22% projected growth (2020-2030)',
    companies: ['Google', 'Microsoft', 'Amazon', 'Meta', 'Netflix']
  },
  'ml-engineer': {
    title: 'ML Engineer',
    description: 'Machine Learning Engineers design, build, and deploy machine learning systems. They work closely with data scientists to implement ML models in production environments.',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'Docker', 'Kubernetes', 'AWS/Azure'],
    requirements: [
      'Bachelor\'s degree in Computer Science or related field',
      'Strong programming skills in Python',
      'Experience with ML frameworks (TensorFlow, PyTorch)',
      'Knowledge of cloud platforms and DevOps',
      'Understanding of software engineering principles'
    ],
    salary: '₹9,00,000 - ₹16,00,000',
    growth: '25% projected growth (2020-2030)',
    companies: ['Tesla', 'OpenAI', 'NVIDIA', 'Uber', 'Airbnb']
  },
  'ai-product-manager': {
    title: 'AI Product Manager',
    description: 'AI Product Managers lead the strategy and development of AI-powered products. They bridge the gap between technical teams and business stakeholders.',
    skills: ['Product Strategy', 'AI/ML Knowledge', 'Project Management', 'Data Analysis', 'Stakeholder Management'],
    requirements: [
      'Bachelor\'s degree in Business, Computer Science, or related field',
      'Experience in product management',
      'Understanding of AI/ML concepts and applications',
      'Strong communication and leadership skills',
      'Experience with agile development methodologies'
    ],
    salary: '₹10,00,000 - ₹18,00,000',
    growth: '20% projected growth (2020-2030)',
    companies: ['Apple', 'Google', 'Microsoft', 'Salesforce', 'Adobe']
  }
};

// Show career details modal
function showCareerDetails(careerId) {
  const modal = document.getElementById('careerModal');
  const modalContent = document.getElementById('modalContent');
  const career = careerData[careerId];
  
  if (career) {
    modalContent.innerHTML = `
      <div class="career-details">
        <h2>${career.title}</h2>
        <p class="career-description">${career.description}</p>
        
        <div class="career-info">
          <div class="info-section">
            <h3>Required Skills</h3>
            <div class="skills-list">
              ${career.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
          </div>
          
          <div class="info-section">
            <h3>Requirements</h3>
            <ul class="requirements-list">
              ${career.requirements.map(req => `<li>${req}</li>`).join('')}
            </ul>
          </div>
          
          <div class="info-section">
            <h3>Salary Range</h3>
            <p class="salary-info">${career.salary}</p>
          </div>
          
          <div class="info-section">
            <h3>Job Growth</h3>
            <p class="growth-info">${career.growth}</p>
          </div>
          
          <div class="info-section">
            <h3>Top Companies</h3>
            <div class="companies-list">
              ${career.companies.map(company => `<span class="company-tag">${company}</span>`).join('')}
            </div>
          </div>
        </div>
        
        <div class="modal-actions">
          <button class="btn-primary" onclick="startAssessment('${careerId}')">Start Assessment for This Career</button>
          <button class="btn-secondary" onclick="closeModal()">Close</button>
        </div>
      </div>
    `;
    
    modal.style.display = 'block';
  }
}

// Close modal
function closeModal() {
  const modal = document.getElementById('careerModal');
  modal.style.display = 'none';
}

// Start assessment for specific career
function startAssessment(careerId) {
  // Store the selected career in localStorage
  localStorage.setItem('selectedCareer', careerId);
  // Redirect to assessment page
  window.location.href = 'assessment.html';
}

// Close modal when clicking outside of it
window.onclick = function(event) {
  const careerModal = document.getElementById('careerModal');
  const signUpModal = document.getElementById('signUpModal');
  const loginModal = document.getElementById('loginModal');
  
  if (event.target === careerModal) {
    closeModal();
  } else if (event.target === signUpModal) {
    closeSignUpModal();
  } else if (event.target === loginModal) {
    closeLoginModal();
  }
}

// Sign Up Modal Functions
function showSignUpModal() {
  const modal = document.getElementById('signUpModal');
  modal.style.display = 'block';
}

function closeSignUpModal() {
  const modal = document.getElementById('signUpModal');
  modal.style.display = 'none';
}

// Login Modal Functions
function showLoginModal() {
  closeSignUpModal();
  const modal = document.getElementById('loginModal');
  modal.style.display = 'block';
}

function closeLoginModal() {
  const modal = document.getElementById('loginModal');
  modal.style.display = 'none';
}

// Form Submissions
document.addEventListener('DOMContentLoaded', function() {
  // Sign Up Form
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const formData = new FormData(signupForm);
      const userData = {
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        password: formData.get('password'),
        experience: formData.get('experience'),
        interests: formData.getAll('interests')
      };
      
      // Store user data in localStorage (in a real app, this would be sent to a server)
      localStorage.setItem('userData', JSON.stringify(userData));
      localStorage.setItem('isLoggedIn', 'true');
      
      alert('Account created successfully! Welcome to AI Career Navigator.');
      closeSignUpModal();
      signupForm.reset();
    });
  }
  
  // Login Form
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const formData = new FormData(loginForm);
      const email = formData.get('email');
      const password = formData.get('password');
      
      // Check if user exists (in a real app, this would be validated against a server)
      const storedUserData = localStorage.getItem('userData');
      if (storedUserData) {
        const userData = JSON.parse(storedUserData);
        if (userData.email === email && userData.password === password) {
          localStorage.setItem('isLoggedIn', 'true');
          alert('Login successful! Welcome back.');
          closeLoginModal();
          loginForm.reset();
        } else {
          alert('Invalid email or password. Please try again.');
        }
      } else {
        alert('No account found with this email. Please sign up first.');
      }
    });
  }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Add scroll effect to navbar
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 100) {
    navbar.style.background = 'linear-gradient(135deg, rgba(35, 83, 71, 0.95) 0%, rgba(11, 43, 38, 0.95) 100%)';
    navbar.style.backdropFilter = 'blur(10px)';
  } else {
    navbar.style.background = 'linear-gradient(135deg, #235347 0%, #0B2B26 100%)';
    navbar.style.backdropFilter = 'none';
  }
});

// Add animation to feature cards on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe feature and career cards
document.addEventListener('DOMContentLoaded', function() {
  const cards = document.querySelectorAll('.feature-card, .career-card');
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  });
});

