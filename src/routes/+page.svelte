<script lang="ts">
  import { fixes } from "#lib/fixes.ts";
  let selected = $state(fixes[0].id);
  let current = $derived(fixes.find((fix) => fix.id === selected) ?? fixes[0]);
</script>

<h1>Often the whole repair is a single line.</h1>

<div class="wrapper">
  <div class="fixes">
    {#each fixes as fix (fix.id)}
      <button
        type="button"
        aria-pressed={selected === fix.id}
        onclick={() => (selected = fix.id)}
      >
        <del>{fix.was}</del>
        <ins>{fix.now}</ins>
      </button>
    {/each}
  </div>

  <aside aria-live="polite">
    <p>{current.project}, merged {current.merged}</p>
    <h2>{current.title}</h2>
    <p>{current.problem}</p>
    <p>{current.result}</p>
    <a href={current.href}>{current.linkText}</a>
  </aside>
</div>

<style>
  .wrapper {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.fixes {
  display: flex;
  flex-direction: column;
}

@media (min-width: 768px) {
  .wrapper {
    flex-direction: row;
    align-items: flex-start;
    gap: 72px;
  }

  .fixes {
    flex: 2 1 0;
    min-width: 0;
  }

  aside {
    flex: 1 1 0;
    max-width: 400px;
  }
}

  button {
    text-align: left;
    padding: 1.2rem 1rem 1.25rem;
    background-color: white;
    border: None;
    border-bottom: 1px solid #cfc9dc;
  }

  del,
  ins {
    display: block;
    font-size: clamp(20px, 3vw, 42px);
    font-family: monospace;
    overflow-wrap: anywhere;
    line-height: 1.3;
  }

  del {
    color: #6f687d;
    text-decoration: line-through 3px #6b34d6;
  }

  ins {
    color: #6b34d6;
    text-decoration: none;
  }

  button[aria-pressed="true"] {
    background: #f1ebfd;
  }

</style>
