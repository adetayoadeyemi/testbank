const API_BASE = 'https://testbank-one.vercel.app/api'

export interface LoginPayload {
  username: string
  password: string
}

export interface LoginResponse {
  accessToken: string
  hasPin: boolean
}

export interface AccountDetails {
  accountNumber: string
  balance: number
}

export function useApi() {
  async function login(payload: LoginPayload): Promise<LoginResponse> {
    const response = await $fetch<LoginResponse | { error: boolean; message: string }>(
      '/api/auth/login',
      {
        method: 'POST',
        body: payload,
        headers: { 'Content-Type': 'application/json' },
      }
    )

    if ('error' in response && response.error) {
      throw new Error('Username or password incorrect')
    }

    return response as LoginResponse
  }

  async function getAccountDetails(accessToken: string): Promise<AccountDetails> {
    return $fetch<AccountDetails>('/api/account/get-details', {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
  }

  return {
    login,
    getAccountDetails,
    baseUrl: API_BASE,
  }
}
