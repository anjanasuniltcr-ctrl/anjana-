// script.js — small interactions
document.addEventListener('DOMContentLoaded',()=>{
  // set year
  document.getElementById('year').textContent = new Date().getFullYear();

  // example counts — edit in HTML or here
  const projectCount = 2;
  const ieeeCount = 1;
  document.getElementById('project-count').textContent = projectCount;
  document.getElementById('ieee-count').textContent = ieeeCount;

  // links: edit hrefs if needed
  // document.getElementById('github-link').href = 'https://github.com/your-username';
  // document.getElementById('linkedin-link').href = 'https://www.linkedin.com/in/your-profile';

  // nav toggle for mobile
  const navToggle = document.querySelector('.nav-toggle');
  navToggle.addEventListener('click',()=>{
    const links = document.querySelector('.nav-links');
    if(links.style.display==='flex') links.style.display='none';
    else links.style.display='flex';
  });

  // contact form handling: send email via mailto (no backend)
  const form = document.getElementById('contact-form');
  const formMsg = document.getElementById('form-msg');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name');
    const email = data.get('email');
    const message = data.get('message');
    const subject = encodeURIComponent('Portfolio contact from ' + name);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    const mailto = `mailto:anjana@example.com?subject=${subject}&body=${body}`;
    window.location.href = mailto;
    formMsg.textContent = 'Opening your email client...';
  });

  // smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const target = document.querySelector(a.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth'});
      }
    })
  });
});
