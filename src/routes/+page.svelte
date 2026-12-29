<script lang="ts">
  import { fixes } from "#lib/fixes.ts";
  let selected = $state(fixes[0].id);
  let current = $derived(fixes.find((fix) => fix.id === selected));
</script>

<h1>Often the whole repair is a single line.</h1>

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

<aside aria-live="polite">
<p>{current?.project}, merged {current?.merged}</p>
<h1>{current?.title}</h1>
<p>{current?.problem}</p>
<p>{current?.result}</p>
<a href={current?.href}>{current?.linkText}</a>
</aside>


<!-- Find the selected fix. selected holds only an id, but the
story needs the whole fix. Make a second variable that finds it in
fixes. It's worked out from selected, so which rune does it need?
Show it after the loop, in an <aside>:
the project and merge date
the title, as an <h2>
the problem and the result, as two paragraphs
a link that uses href and linkText
Add aria-live="polite" to the <aside>, so screen readers announce
    the new story when it changes. -->



<style>
  del,
  ins {
    display: block;
  }

  button[aria-pressed="true"] {
    background: #f1ebfd;
  }
</style>
