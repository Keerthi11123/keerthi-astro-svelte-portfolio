<script> export let cfg; </script>
<section id="contact" class="container section">
  <h2>Contact</h2>
  <p class="muted">Interested in collaborating or hiring? I’m open to opportunities in data, backend, and AI/ML.</p>
  <div style="display:flex;gap:10px;margin-top:10px">
    {#if cfg?.email}<a class="btn primary" href={"mailto:"+cfg.email}>Email Me</a>{/if}
    {#if cfg?.social?.github}<a class="btn" href={cfg.social.github} target="_blank" rel="noreferrer">GitHub</a>{/if}
    {#if cfg?.social?.linkedin}<a class="btn" href={cfg.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>{/if}
  </div>
  <p class="muted" style="font-size:12px;margin-top:6px">No phone number listed by design.</p>
</section>
