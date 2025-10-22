<script> export let cfg; </script>
<section class="container section" style="position:relative;min-height:60vh">
  <h1>Building secure systems and intelligent data products.</h1>
  <p class="muted">I’m <span style="background:linear-gradient(135deg,#7cafff,#9d8cff);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:600">Keerthi Peddireddy</span> — a developer who ships backend services, AI/ML workflows, and automation at scale.</p>
  <div style="display:flex;gap:10px;margin-top:14px">
    <a class="btn primary" href="#projects">Explore Projects</a>
    <a class="btn" href="#contact">Get in Touch</a>
  </div>
  <div style="display:flex;gap:12px;margin-top:12px;flex-wrap:wrap;font-size:14px">
    {#if cfg?.social?.github}<a href={cfg.social.github} target="_blank" rel="noreferrer">GitHub</a>{/if}
    {#if cfg?.social?.linkedin}<a href={cfg.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>{/if}
    {#if cfg?.email}<a href={"mailto:"+cfg.email}>{cfg.email}</a>{/if}
  </div>
</section>
