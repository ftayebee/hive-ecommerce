<template>
  <div class="dark hx-panel relative min-h-dvh overflow-hidden">
    <HiveBackdrop />
    <div class="relative z-10 flex min-h-dvh flex-col items-center justify-center px-4 py-10">
      <div class="mb-8 flex items-center gap-2.5 text-[#F4F7F2]">
        <img src="/hive-mark.png" alt="" width="28" height="28" class="size-7">
        <span class="text-[.95rem] font-semibold tracking-tight">Hive <span class="text-mist font-medium">Admin</span></span>
      </div>
      <main class="hx-glass-dark w-full max-w-[26rem] p-7 sm:p-8">
        <slot />
      </main>
      <p class="text-mist mt-8 text-xs">admin.hiveecommerce.com</p>
    </div>
  </div>
</template>
