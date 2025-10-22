<script>
  export let list = [];
  let query = ''; let active = 'All';
  $: tags = Array.from(new Set(list.flatMap(p=>p.tags))).sort();
  $: filtered = list.filter(p => {
    const q = (p.title + p.description + p.tags.join(' ')).toLowerCase();
    const matchQ = q.includes(query.toLowerCase());
    const matchT = active === 'All' || p.tags.includes(active);
    return matchQ && matchT;
  });
</script>
<section id="projects" class="container section">
  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
    <h2>Projects</h2>
    <input placeholder="Search projects, tags..." bind:value={query}
      style="width:280px;max-width:100%;background:var(--card);border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:8px 10px;color:var(--text)"/>
  </div>
  <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
    <button class="tag" on:click={() => active='All'} aria-pressed={active==='All'}>All</button>
    {#each tags as t}<button class="tag" on:click={() => active=t} aria-pressed={active===t}>{t}</button>{/each}
  </div>
  <div class="grid cols-3" style="margin-top:12px">
    {#each filtered as p}
      <article class="card" style="overflow:hidden">
        <div style="height:140px;background:linear-gradient(135deg,#7cafff55,#9d8cff55)"></div>
        <div style="padding:12px">
          <h3 style="margin:0 0 6px 0">{p.title}</h3>
          <p class="muted" style="font-size:14px">{p.description}</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">
            {#each p.tags as t}<span class="tag">{t}</span>{/each}
          </div>
        </div>
      </article>
    {/each}
  </div>
</section>
