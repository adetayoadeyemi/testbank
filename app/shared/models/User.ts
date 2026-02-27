export default class User {
  id: string
  firstName: string
  lastName: string
  accessToken: string
  hasPin: boolean

  constructor(initData?: Partial<User>) {
    this.id = initData && initData.id || ""
    this.firstName = initData && initData.firstName || ""
    this.lastName = initData && initData.lastName || ""
    this.accessToken = initData && initData.accessToken || ""
    this.hasPin = initData && initData.hasPin || false
  }
}
