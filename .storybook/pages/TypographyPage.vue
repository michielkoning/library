<script setup lang="ts">
import CenterWrapper from '@/components/CenterWrapper/CenterWrapper.vue'
</script>

<template>
  <main>
    <center-wrapper size="md">
      <header>
        <p>WDT theme · Sora and Domine</p>
        <h1>Typography</h1>
      </header>

      <section>
        <h2>Heading scale</h2>
        <div v-for="level in [1, 2, 3, 4]" :key="level" class="sample">
          <component :is="'h' + level">H{{ level }} - The community print studio</component>
        </div>
      </section>

      <section>
        <h2>Body text</h2>
        <p>
          Every Saturday, the studio opens its doors to <strong>first-time printmakers</strong>.
          Bring a sketch or start with a single shape. The same stencil can look quite different
          when you change <em>just one colour</em>.
        </p>
        <p><a href="#materials">See what to bring</a></p>
        <p class="small">Small print · The studio opens 15 minutes before each session.</p>
        <blockquote>My favourite print came from the ink left on the screen.”</blockquote>
      </section>

      <section id="materials">
        <h2>Lists</h2>
        <h3>What to bring</h3>
        <ul>
          <li>A sketch or a photograph</li>
          <li>An apron or an old shirt</li>
        </ul>
        <h3>Your first print</h3>
        <ol>
          <li>Place your stencil on the paper.</li>
          <li>Lower the screen and pull the ink across it.</li>
          <li>Lift the screen and hang your print to dry.</li>
        </ol>
      </section>

      <section>
        <h2>Code</h2>
        <p>Use <code>--font-family-heading</code> for the heading typeface.</p>
        <pre><code>font-family: var(--font-family-heading);
font-size: var(--font-size-h2);</code></pre>
      </section>
    </center-wrapper>
  </main>
</template>

<style scoped>
main {
  padding-block: var(--spacing-8);
  color: var(--color-fg);
  background: var(--color-bg);
}

section {
  padding-block-start: var(--spacing-6);
  margin-block-start: var(--spacing-8);
  border-block-start: 1px solid var(--color-border);
}

.sample {
  margin-block-start: var(--spacing-6);
}

code {
  overflow-wrap: anywhere;
}

.sample code,
.small {
  font-size: var(--font-size-sm);
  color: var(--color-fg-muted);
}

.sample code {
  display: block;
  margin-block-end: var(--spacing-2);
}

ul,
ol {
  padding-inline-start: var(--spacing-6);
}
</style>
