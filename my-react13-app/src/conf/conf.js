const conf = {
 appWriteUrl: String(import.meta.env.vite_Appwrite_URL),
      appWriteProjectId: String(import.meta.env.vite_Appwrite_VITE_PROJECT_ID),
      appWriteDatabseId: String(import.meta.env.vite_Appwrite_VITE_DATABASE_ID),
      appWriteCollectionID: String(import.meta.env.vite_Appwrite_VITE_COLLECTIONS_ID),
      appWriteBucketId: String(import.meta.env.vite_Appwrite_VITE_BUCKET_ID),
      
}

export default conf