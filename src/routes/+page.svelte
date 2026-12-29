<script lang="ts">
  import { fixes } from "#lib/fixes.ts";
  let selected = $state(fixes[0].id);
</script>

<h1>Often the whole repair is a single line.</h1>

{#each fixes as fix (fix.id)}
  <button
    type="button"
    aria-pressed={selected == fix.id ? true : false}
    onclick={() => (selected = fix.id)}
  >
    <del>{fix.was}</del>
    <ins>{fix.now}</ins>
  </button>
{/each}

<style>
  del,
  ins {
    display: block;
  }

  button[aria-pressed="true"] {
    background: #f1ebfd;
  }
</style>
