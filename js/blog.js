// ============================================================================
// BLOG PAGE + INDIVIDUAL POST PAGE
// - On blog.html: loads published posts; if none exist yet, shows "Blogs are
//   coming soon" with an Interested button.
// - Clicking Interested saves the click directly into Supabase (blog_interests)
//   without redirecting or requiring the visitor to fill out a form.
// - On post.html: renders one post from ?slug=...
// ============================================================================

(function () {
  const cfg = window.SITE_CONFIG;
  const listEl = document.getElementById('blogList');
  const postEl = document.getElementById('blogPost');

  // Safe localStorage helpers (in case a browser blocks storage)
  function storageGet(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function storageSet(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }

  const INTEREST_DONE_KEY = 'amphotogo_blog_interest_done';
  const INTEREST_TOKEN_KEY = 'amphotogo_blog_interest_token';

  // --------------------------------------------------------------------------
  // Fetch published posts from Supabase
  // --------------------------------------------------------------------------
  async function fetchPosts() {
    const url = `${cfg.supabaseUrl}/rest/v1/blog_posts?select=*&published=eq.true&order=created_at.desc`;
    const res = await fetch(url, {
      headers: { apikey: cfg.supabaseKey }
    });
    if (!res.ok) throw new Error('Failed to load posts: ' + res.status);
    return res.json();
  }

  // --------------------------------------------------------------------------
  // Register interest directly into Supabase
  // - Uses a stable per-browser token so the same visitor is only counted once
  // - 409 conflict means the token already exists -> treat as already saved
  // --------------------------------------------------------------------------
  function getOrCreateToken() {
    let token = storageGet(INTEREST_TOKEN_KEY);
    if (!token) {
      token = (window.crypto && typeof crypto.randomUUID === 'function')
        ? crypto.randomUUID()
        : `tok-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      storageSet(INTEREST_TOKEN_KEY, token);
    }
    return token;
  }

  async function registerInterest() {
    const token = getOrCreateToken();
    const url = `${cfg.supabaseUrl}/rest/v1/blog_interests`;

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        apikey: cfg.supabaseKey,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal' // No response body needed (also means no read permission required)
      },
      body: JSON.stringify({
        client_token: token,
        source: 'blog-page'
      })
    });

    if (res.ok || res.status === 409) {
      storageSet(INTEREST_DONE_KEY, '1');
      return true;
    }
    throw new Error('Interest save failed: ' + res.status);
  }

  // --------------------------------------------------------------------------
  // Blog listing page (blog.html)
  // --------------------------------------------------------------------------
  if (listEl) {
    fetchPosts().then(posts => {
      // No published posts yet -> show "Blogs are coming soon" block
      if (!posts.length) {
        listEl.innerHTML = `
          <div class="blog-coming-soon">
            <h2>Blogs are coming soon</h2>
            <p class="blog-saying">“Every frame is a pause button on life — soon, the stories behind those pauses will live here.”</p>
            <p class="blog-interest-line">
              Click the button if you're interested in learning about the journey of a photographer trying to leave his mark in the world of creativity.
            </p>
            <button class="btn btn-green" id="blogInterestedBtn" type="button">Interested</button>
            <p class="blog-interest-status" id="blogInterestStatus" role="status" aria-live="polite"></p>
          </div>
        `;

        const interestedBtn = listEl.querySelector('#blogInterestedBtn');
        const statusEl = listEl.querySelector('#blogInterestStatus');

        function showRegisteredState() {
          interestedBtn.textContent = 'You’re on the list ✓';
          interestedBtn.disabled = true;
          statusEl.textContent = 'Thanks! I’ll let you know when the first post goes live.';
        }

        // Already clicked from this browser before
        if (storageGet(INTEREST_DONE_KEY) === '1') {
          showRegisteredState();
        } else if (interestedBtn) {
          interestedBtn.addEventListener('click', async () => {
            const originalText = interestedBtn.textContent;
            interestedBtn.disabled = true;
            interestedBtn.textContent = 'Saving...';
            statusEl.textContent = '';

            try {
              await registerInterest();
              showRegisteredState();
            } catch (err) {
              console.error(err);
              interestedBtn.disabled = false;
              interestedBtn.textContent = originalText;
              statusEl.textContent = 'Could not save right now. Please try again in a moment.';
            }
          });
        }
        return;
      }

      // Normal blog list when posts exist
      listEl.innerHTML = posts.map(p => `
        <a class="blog-card" href="post.html?slug=${encodeURIComponent(p.slug)}">
          ${p.cover_image ? `<img src="${p.cover_image}" alt="${p.title}" loading="lazy">` : ''}
          <div class="blog-card-body">
            <h3>${p.title}</h3>
            <p>${p.excerpt || ''}</p>
          </div>
        </a>
      `).join('');
    }).catch(() => {
      listEl.innerHTML = `<p style="color:var(--text-muted)">Unable to load blog posts right now.</p>`;
    });
  }

  // --------------------------------------------------------------------------
  // Individual post page (post.html?slug=...)
  // --------------------------------------------------------------------------
  if (postEl) {
    const params = new URLSearchParams(location.search);
    const slug = params.get('slug');

    if (!slug) {
      postEl.innerHTML = `<p>Post not found.</p>`;
      return;
    }

    fetchPosts().then(posts => {
      const post = posts.find(p => p.slug === slug);
      if (!post) {
        postEl.innerHTML = `<p>Post not found.</p>`;
        return;
      }

      document.title = `${post.title} — ${cfg.brand}`;
      const html = window.marked ? marked.parse(post.content || '') : (post.content || '');

      postEl.innerHTML = `
        ${post.cover_image ? `<img src="${post.cover_image}" alt="${post.title}" style="width:100%;border-radius:14px;margin-bottom:24px;">` : ''}
        <h1>${post.title}</h1>
        <div>${html}</div>
      `;
    }).catch(() => {
      postEl.innerHTML = `<p>Unable to load post.</p>`;
    });
  }
})();
