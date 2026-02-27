export default class User {

    id: string
    firstName:string
    lastName: string

    constructor(initData?: Partial<User>){
        this.id = initData && initData.id || ""
        this.firstName = initData && initData.firstName || ""
        this.lastName = initData && initData.lastName || ""
    }
    
}