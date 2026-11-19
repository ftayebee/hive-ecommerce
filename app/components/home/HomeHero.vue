<template>
  <img src="/organism-poster.webp" alt="" width="900" height="900" fetchpriority="high" decoding="async" class="hero-poster" aria-hidden="true">
  <section data-hero data-stage="hero" data-index="Organism" class="relative flex min-h-[100svh] flex-col gx pb-8 pt-[calc(var(--bar)+3vh)]" aria-labelledby="hero-h">
    <h1 id="hero-h" class="relative z-10 flex flex-1 flex-col justify-end lg:justify-start" aria-label="Sell everywhere, grow as one">
      <span class="rise block d-mega" aria-hidden="true"><span class="w"><span style="--i:0">Sell</span></span></span>
      <span class="rise block serif text-[clamp(3rem,10.5vw,12rem)] leading-[.92] text-deep lg:ml-[9vw]" aria-hidden="true"><span class="w"><span style="--i:1">everywhere,</span></span></span>
      <span class="rise block d-mega" aria-hidden="true"><span class="w"><span style="--i:2">grow</span></span>{{ ' ' }}<span class="w"><span style="--i:3">as</span></span>{{ ' ' }}<span class="w"><span style="--i:4">one</span></span></span>
    </h1>
    <div class="relative z-10 mt-10 grid gap-8 md:grid-cols-12 md:items-end">
      <p data-reveal style="--d:.6s" class="meta uppercase md:col-span-3">Hive Ecommerce<br>Marketplace growth studio</p>
      <p data-reveal style="--d:.7s" class="lede max-w-[40ch] md:col-span-5">We grow brands on Amazon, Walmart and every marketplace beyond, as one living system of strategy, creative, advertising and operations.</p>
      <div data-reveal style="--d:.8s" class="flex flex-wrap gap-2 md:col-span-4 md:justify-end">
        <UiBtn to="/growth-audit/">Free growth audit</UiBtn>
        <UiBtn to="/services/" variant="line" :arrow="false">Explore services</UiBtn>
      </div>
    </div>
    <p class="meta pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 uppercase opacity-60 lg:block" aria-hidden="true">Move to touch the organism · Scroll to evolve it</p>
  </section>
</template>
