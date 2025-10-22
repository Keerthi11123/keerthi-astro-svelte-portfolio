<script> export let items=[]; </script>
<section id="experience" class="container section">
  <h2>Experience</h2>
  <div class="grid" style="margin-top:12px">
    {#each items as e}
      <div class="card" style="padding:14px">
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
          <div>
            <div style="font-weight:600">{e.role} — {e.company}</div>
            <div class="muted" style="font-size:12px">{e.location} • {e.period}</div>
          </div>
          <div class="muted" style="font-size:12px">{e.stack?.join(' · ')}</div>
        </div>
        <ul style="margin:8px 0 0 18px;font-size:14px">
          {#each e.bullets as b}<li>{b}</li>{/each}
        </ul>
      </div>
    {/each}
  </div>
</section>
