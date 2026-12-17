(function () {
  const cfg = window.SITE_CONFIG;
  const listEl = document.getElementById('blogList');
  const postEl = document.getElementById('blogPost');

  async function fetchPosts() {
    const url = `${cfg.supabaseUrl}/rest/v1/blog_posts?select=*&published=eq.true&order=created_at.desc`;
    const res = await fetch(url, {
      headers: {
        apikey: cfg.supabaseKey,
        Authorization: `Bearer ${cfg.supabaseKey}`
      }
    });
    if (!res.ok) throw new Error('Failed to load posts');
    return res.json();
  }

  if (listEl) {
    fetchPosts().then(posts => {
      if (!posts.length) {
        listEl.innerHTML = `<p style="color:var(--text-muted)">No blog posts yet. Add one in Supabase.</p>`;
        return;
      }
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
