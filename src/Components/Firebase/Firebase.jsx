
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { addDoc, collection, getFirestore, getDocs, updateDoc, doc, deleteDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDpXiM6b--QlYNbrgZdRQIWIyn1GJ8mnqI",
  authDomain: "olx-clone-e1ef7.firebaseapp.com",
  projectId: "olx-clone-e1ef7",
  storageBucket: "olx-clone-e1ef7.firebasestorage.app",
  messagingSenderId: "223976716042",
  appId: "1:223976716042:web:dd2a7499170b2b3e4e6cf3"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app)
const provider = new GoogleAuthProvider();
const storage = getStorage();
const firestore = getFirestore();



const fetchFromFireStore = async () => {
    try {
        const productsCollection = collection(firestore,'products');
        const productSnapshot = await getDocs(productsCollection);
        const productList = productSnapshot.docs.map(doc=>(
            {
                id: doc.id,
                ...doc.data()
            }
        ))
        console.log('Fetched products from Firestore',productList);
        return productList;
    } catch (error) {
        console.error("Error fetching products from Firestore", error);
        return [];
    }
}


const addProductToFirestore = async (productData) => {
  try {
    const docRef = await addDoc(collection(firestore, "products"), productData);
    return docRef.id;
  } catch (err) {
    console.error("Error adding product:", err);
    return null;
  }
}

const updateProductInFirestore = async (id, updatedData) => {
  try {
    const docRef = doc(firestore, "products", id);
    await updateDoc(docRef, updatedData);
  } catch (err) {
    console.error("Error updating product:", err);
  }
}

const deleteProductFromFirestore = async (id) => {
  try {
    await deleteDoc(doc(firestore, "products", id));
  } catch (err) {
    console.error("Error deleting product:", err);
  }
}


export{
    auth, 
    provider,
    storage,
    firestore,
    fetchFromFireStore,
    addProductToFirestore,
    updateProductInFirestore,
    deleteProductFromFirestore
}