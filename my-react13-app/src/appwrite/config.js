import conf from '../conf.js',
import {client, ID, Database, Storage, Query} from "aapwrite";

export class Serivce{
    client = new client();
    database;
    bucket; 

    constructor() {
      .setEndpoint(conf.appwriteUrl);
      .setProject(conf.appprojectId);
      this.database = new Database(this.client);
      this.bucket = new Storage(this.client);
    }

    async createPost({title, slug, content, featurdImage, status, useId}){
        try {
            return await this.database.createDocument(
                conf.appwriteDatabaseId,
                conf.appWriteCollectionsId,
                slug,
                {
                    title,
                    content,
                    featurdImage,
                    status,
                    userId,
                }
            )
        } catch (error) {
            console.log("Appwrite serive :: createPost :: error, error");
        }
    }

    async createPost({title, slug, content, featurdImage, status, userId}){

    }

    async createPost(slug, {title, content, featurdImage, status}){
        try {
            return await this.database.updateDocument(
                conf.appwriteDatabaseId,
                conf.appWriteCollectionsId,
                slug,
                {
                    title,
                    content,
                    featurdImage,
                    status,
                }
            )
        } catch (error) {
            console.log("Appwrite serive :: updataPost :: error, erro")
        }

        async deletePost(slug){
            try {
                await this.database.deleteDocument(
                    conf.appwriteDatabaseId,
                    conf.appWriteCollectionsId,
                    slug
                )
                return true,
            } catch (error) {
                console.log("Appwrite Serive :: deletePost :: error", error);
                return false,
            }
        }

        async getComputedStyle(slug) {
            try {
                return await this.database.getDocument(
                    conf.appwriteDatabaseId,
                    conf.appWriteCollectionsId,
                    slug
                )
            }
        } catch(error) {
            console.log("Appwrite serive :: getPost :: error", error);
            return false,
        }

        async getPosts(queries = [Query.equal("status", "active")]) {
            try {
                return await this.database.listDocuments(
                    conf.appwriteDatabaseId,
                    conf.appWriteCollectionsId,
                    queries,
                    
                )
            } catch (error) {
                console.log("appwrite serive :: getpost :: error", error);
                return false
            }
        }


        // file uploadFile

        async uploadFile(file){
            try {
                return await this.bucket.createFile(
                    conf.appwriteBucketId,
                    ID.unique(),
                    file
                )
            } catch(error) {
                console.log("appwrite serive :: uploadFile :: error", error);
                return false
            } 
        }

        async deleteFile(fileId){
            await this.bucket.deleteFile(
                conf.appwriteBucketId,
                fileId,
            )
            return true
        } catch (error) {
            console.log("appwrite serive :: deleteFile :: error", error);
            return false
        }

        async deleteFile(fileId) {

        }
        getFilePreview(fileId){
        return this.bucket.getFilePreview(
            conf.appwriteBucketId,
            fileId
        }
}

const serivce = new Serivce()
export default Serivce