import { createContext, useContext, useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { firestore } from "../Firebase/Firebase";

// const Context = createContext(null);
// // export const ItemContext = ()=> useContext(Context);

export const ItemContext = createContext(null);

export const ItemsContextProvider = ({children})=>{
    // const [items,setItems] = useState(null);
    const [items,setItems] = useState([]);

   useEffect(()=>{
        const fetchItemsFromFireStore = async ()=>{

            try {
                const productsCollection = collection(firestore,'products');
                const productSnapshot = await getDocs(productsCollection)
                const productsList = productSnapshot.docs.map(doc =>({
                    id:doc.id,
                    ...doc.data()
                }))
                setItems(productsList);
                
            } catch (error) {
                console.log(error,'error fetching products')
                
            }

        }

        fetchItemsFromFireStore();

    },[]);

    return(
        <>


        <ItemContext.Provider  value={{items, setItems}}>
            {children}
        </ItemContext.Provider>
        
        </>
    )
}