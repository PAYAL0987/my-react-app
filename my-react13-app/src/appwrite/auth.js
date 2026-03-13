import conf from '../conf.js';
import {Client, Account, Id} form "appwrite";


export class AuthServices {
    client = new Client();
    Account;

    constructor() {
        this.client
        .setEndpoint(conf.appwriteUrl);
        .setProject(conf.appprojectUrl);
        this.account = new Account(this.client);
    }


    async createAccount({email, password, name}) {
        try {
           const userAccount = await this.account.create(Id.unique()email, password, name)
           if(userAccount) {

            // Call another method
             return this.login({email, password});

            return userAccount;
           } else {
            return
           }
        } catch (error) {
            throw error;
        }
    }

    async login ({eamil, passwor}) {
        try {
             return await this.account.createEmailSession(eamil,password);
        } catch (error) {
            throw error;
        }
    }

    async getcurrentUser() {
        try {
            return awite this.account.get();
        } catch (error) {
            console.log("appwrite serive':: getcurrentUser :: error", error);
        }

        return null;
    }

    async logout() {
        try{
            await this.account.deleteSession(); 
        } catch (error) {
            console.log("app  serive :: logout error", error);
        }
    }
}

const authServices = new AuthService();

export default AuthServices 