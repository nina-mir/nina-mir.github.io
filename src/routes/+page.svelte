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
    gap: 5rem;
    height: 80vh;
  }

  .fixes {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
  }

  aside {
    max-width: 30rem;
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
    font-size: 3rem;
    font-family: Monospace;
    line-clamp: clamp(20px, 3vw, 42px);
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

  @media (max-width: 767px) {
    .wrapper {
      flex-direction: column;
      justify-content: space-between;
    }
  }
</style>
