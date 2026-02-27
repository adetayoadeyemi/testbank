const EXTERNAL_API = 'https://testbank-one.vercel.app/api'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ username: string; password: string }>(event)

  try {
    const response = await $fetch<{ accessToken: string; hasPin: boolean } | { error: boolean; message: string }>(
      `${EXTERNAL_API}/login`,
      {
        method: 'POST',
        body: { username: body.username, password: body.password },
        headers: { 'Content-Type': 'application/json' },
      }
    )

    if ('error' in response && response.error) {
      throw createError({ statusCode: 401, statusMessage: 'Username or password incorrect' })
    }

    return response
  } catch (err: unknown) {
    if (err && typeof err === 'object' && 'statusCode' in err) throw err
    throw createError({ statusCode: 401, statusMessage: 'Username or password incorrect' })
  }
})
