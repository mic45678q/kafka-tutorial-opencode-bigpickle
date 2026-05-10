const pages = [
  { num: '01', title: 'Introduction', file: '01-introduction.html', subtitle: 'What is Kafka and why use it' },
  { num: '02', title: 'Setup & Installation', file: '02-setup.html', subtitle: 'Installing and running Kafka locally' },
  { num: '03', title: 'Topics', file: '03-topics.html', subtitle: 'Topics, partitions, and replication' },
  { num: '04', title: 'Producers', file: '04-producers.html', subtitle: 'Writing producers in Python' },
  { num: '05', title: 'Consumers', file: '05-consumers.html', subtitle: 'Writing consumers in Python' },
  { num: '06', title: 'Advanced', file: '06-advanced.html', subtitle: 'Kafka Streams, Connect, and best practices' },
];

// Highlight active page in sidebar
document.addEventListener('DOMContentLoaded', () => {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const links = document.querySelectorAll('.sidebar a');
  links.forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // Mobile menu toggle
  document.querySelector('.menu-toggle')?.addEventListener('click', () => {
    document.querySelector('.sidebar')?.classList.toggle('open');
  });

  // Close sidebar on link click (mobile)
  document.querySelectorAll('.sidebar a').forEach(a => {
    a.addEventListener('click', () => {
      document.querySelector('.sidebar')?.classList.remove('open');
    });
  });
});

// Generate sidebar nav (used on page load)
function buildSidebar() {
  const nav = document.querySelector('.sidebar nav');
  if (!nav) return;
  let html = '<h3>Tutorial</h3><ul>';
  pages.forEach(p => {
    html += `<li><a href="${p.file}">${p.num}. ${p.title}</a></li>`;
  });
  html += '</ul>';
  nav.innerHTML = html;
}

// Generate prev/next navigation
function buildPageNav(currentNum) {
  const container = document.getElementById('page-nav');
  if (!container) return;

  const idx = pages.findIndex(p => p.num === currentNum);
  const prev = idx > 0 ? pages[idx - 1] : null;
  const next = idx < pages.length - 1 ? pages[idx + 1] : null;

  const prevHtml = prev
    ? `<a href="${prev.file}">&larr; ${prev.title}</a>`
    : `<a class="disabled">&larr; Previous</a>`;

  const nextHtml = next
    ? `<a href="${next.file}">${next.title} &rarr;</a>`
    : `<a class="disabled">Next &rarr;</a>`;

  container.innerHTML = prevHtml + nextHtml;
}

// Template helper: returns full page HTML
function createPage(title, subtitle, content, currentNum) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} - Kafka Tutorial</title>
  <link rel="stylesheet" href="../assets/css/style.css">
</head>
<body>
  <header>
    <button class="menu-toggle" aria-label="Menu">&#9776;</button>
    <div class="logo"><span>Kafka</span> Tutorial</div>
  </header>

  <aside class="sidebar">
    <nav></nav>
  </aside>

  <main>
    <h1>${title}</h1>
    <p class="subtitle">${subtitle}</p>
    ${content}
    <div class="page-nav" id="page-nav"></div>
  </main>

  <footer>
    <p>Apache Kafka Tutorial &mdash; Built with &hearts;</p>
  </footer>

  <script src="../assets/js/main.js"></script>
  <script>
    buildSidebar();
    buildPageNav('${currentNum}');
  </script>
</body>
</html>`;
}
