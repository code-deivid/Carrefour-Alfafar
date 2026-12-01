<template>
  <section class="not-found container">
    <p class="not-found__code" aria-hidden="true">404</p>
    <h1 class="not-found__title">{{ $t('notFound.title') }}</h1>
    <p class="not-found__text">{{ $t('notFound.text') }}</p>
    <div class="not-found__actions">
      <RouterLink class="button" to="/">{{ $t('notFound.link') }}</RouterLink>
      <RouterLink class="button button--outline" to="/tiendas">
        {{ $t('notFound.storesLink') }}
      </RouterLink>
    </div>
  </section>
</template>

<style scoped lang="scss">
.not-found {
  display: grid;
  justify-items: start;
  gap: var(--space-md);
  padding-block: var(--space-3xl) var(--space-section);

  &__code {
    color: var(--color-blue);
    font-family: var(--font-display);
    font-size: clamp(8rem, 34vw, 24rem);
    font-weight: 800;
    line-height: 0.8;
    letter-spacing: -0.04em;
    text-indent: -0.04em;
  }

  &__title {
    max-width: 16ch;
    margin-top: var(--space-lg);
    color: var(--color-navy);
    font-size: var(--text-3xl);
  }

  &__text {
    max-width: 52ch;
    font-size: var(--text-lg);
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-sm);
    margin-top: var(--space-sm);
  }
}
</style>
