<template>
  <UForm :schema="schema" :state="state" @submit="onSubmit" class="w-full space-y-6">
    <UFormField label="Username" name="username" required>
      <UInput v-model="state.username" type="text" placeholder="Enter your username" size="lg" icon="i-lucide-user" class="w-full" :ui="{ icon: { trailing: { pointer: '' } } }" autocomplete="username"/>
    </UFormField>

    <UFormField label="Password" name="password" required>
      <UInput v-model="state.password" type="password" placeholder="Enter your password" size="lg" icon="i-lucide-lock" class="w-full" :ui="{ icon: { trailing: { pointer: '' } } }" autocomplete="current-password"/>
    </UFormField>

    <UButton type="submit" size="lg" block :loading="props.loading" label="Sign in" icon="i-lucide-log-in" class="font-semibold" />
  </UForm>
</template>

<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

const emit = defineEmits<{ submit: [payload: { username: string; password: string }] }>()

const schema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
})

type Schema = z.output<typeof schema>

const state = reactive({
  username: '',
  password: '',
})

const props = withDefaults(
  defineProps<{
    loading?: boolean
  }>(),
  { loading: false }
)

function onSubmit(event: FormSubmitEvent<Schema>) {
  emit('submit', {
    username: event.data.username,
    password: event.data.password,
  })
}
</script>
