<template>
  <div class="min-h-svh flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950 px-4">
    <div class="mx-auto max-w-md text-center">
      <div class="mb-8 flex justify-center">
        <div class="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
          <UIcon name="i-lucide-landmark" class="size-8 text-primary" />
        </div>
      </div>
      <h1 class="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
        Welcome to TestBank
      </h1>
      <p class="mt-2 text-gray-500 dark:text-gray-400">
        Internet banking made simple. Sign in to access your dashboard.
      </p>
      <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <UButton as="NuxtLink" to="/login" size="lg" icon="i-lucide-log-in">
          Sign in
        </UButton>
        <UButton as="NuxtLink" to="/dashboard" variant="outline" size="lg">
          Go to Dashboard
        </UButton>
      </div>
    </div>
  </div>
</template>