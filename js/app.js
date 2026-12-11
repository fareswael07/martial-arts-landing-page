  // Section data
  const sections = [
    { id: 'section1', label: 'martial-arts' },
    { id: 'section2', label: 'tekwando' },
    { id: 'section3', label: 'boxing' },
    { id: 'section4', label: 'judo' },
    { id: 'section5', label: 'wresling' },
  ];
  const navList = document.getElementById('navbar__list');
  const linkMap = {};
  // nav items
  sections.forEach(section => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = `#${section.id}`;
    a.textContent = section.label;
    a.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById(section.id).scrollIntoView({
        behavior: 'smooth'
      });
    });
    li.appendChild(a);
    navList.appendChild(li);
    linkMap[section.id] = a; // Map section id to link
  });
  //highlight itmes
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const section = entry.target;
  
      if (entry.isIntersecting) {
        // Highlight nav link
        Object.values(linkMap).forEach(link => link.classList.remove('active'));
        linkMap[section.id].classList.add('active');
  
        // Highlight active section
        document.querySelectorAll('section').forEach(sec => sec.classList.remove('active-section'));
        section.classList.add('active-section');
      }
    });
  }, {
    threshold: 0.6
  });
  // Observe all sections
  sections.forEach(section => {
    observer.observe(document.getElementById(section.id));
  });
  let isScrolling;
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    // Show nav when scrolling
    nav.classList.remove('hide');
    // Clear previous timeout
    clearTimeout(isScrolling);
    // Set new timeout to hide nav after 1.5s
    isScrolling = setTimeout(() => {
      nav.classList.add('hide');
    }, 1500);
  });
  document.getElementById('commentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    // Get input values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const commentText = document.getElementById('comment').value.trim();
    if (name && email && commentText) {
      // Create comment element
      const commentDiv = document.createElement('div');
      commentDiv.className = 'comment';
      commentDiv.innerHTML = `
      <p>Name:  ${name}</p>
      <p>Email:  ${email}</p>
      <p>Comment:  ${commentText}</p>
      `;
      // Append comment
      document.getElementById('commentsSection').appendChild(commentDiv);
      // Clear form
      document.getElementById('commentForm').reset();
    }
  });


