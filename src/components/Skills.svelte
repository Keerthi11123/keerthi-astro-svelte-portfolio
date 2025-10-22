<script> export let list=[]; </script>
<section id="skills" class="container section">
  <h2>Skills</h2>
  <div class="grid cols-2" style="margin-top:12px">
    {#each list as s}
      <div class="card" style="padding:14px">
        <div style="font-weight:600">{s.category}</div>
        <div class="muted" style="font-size:14px">{s.items.join(', ')}</div>
      </div>
    {/each}
  </div>
</section>
