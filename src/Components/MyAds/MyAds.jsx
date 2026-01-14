import React, { useEffect, useState, useContext } from "react";
import { collection, query, where, getDocs, deleteDoc, doc } from "firebase/firestore";
import { firestore, fetchFromFireStore } from "../Firebase/Firebase";
import { userAuth } from "../Context/Auth";
import EditAdModal from "../Modal/EditAdModal";
import { ItemContext } from "../Context/Item";



const MyAds = () => {
  const auth = userAuth();
  const { setItems } = useContext(ItemContext); 
  const [myAds, setMyAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState(null);
  const [optionsOpenFor, setOptionsOpenFor] = useState(null);


  const fetchMyAds = async () => {
    if (!auth?.user) return;
    setLoading(true);

    try {
      const q = query(
        collection(firestore, "products"),
        where("userId", "==", auth.user.uid)
      );
      const snapshot = await getDocs(q);
      const list = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setMyAds(list);
    } catch (err) {
      console.error("Error fetching ads:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyAds();
    
  }, [auth?.user]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this ad? This action cannot be undone.")) return;
    try {
      await deleteDoc(doc(firestore, "products", id));
      
      setMyAds((prev) => prev.filter((p) => p.id !== id));

     
      const all = await fetchFromFireStore();
      if (setItems) setItems(all);
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete ad");
    }
  };

 

  if (loading) return <p className="text-center mt-10">Loading your ads...</p>;

  return (
    <>

    
    <div className="p-5 mt-24 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-semibold">My Ads</h1>
        <p className="text-sm text-gray-600">{myAds.length} active {myAds.length === 1 ? 'ad' : 'ads'}</p>
      </div>

      {myAds.length === 0 ? (
        <div className="text-center py-12 bg-white rounded shadow-sm">
          <p className="text-xl font-medium mb-2">You haven't posted any ads yet</p>
          <p className="text-gray-500">Use the Sell button to create your first ad.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {myAds.map((ad) => (
            <div key={ad.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition relative">
              {/* image */}
              <div className="h-48 bg-gray-100 rounded-t-lg overflow-hidden flex items-center justify-center">
                {ad.imageUrl ? (
                  <img
                    src={ad.imageUrl}
                    alt={ad.title}
                    className="object-contain h-full w-full"
                  />
                ) : (
                  <div className="text-gray-400">No image</div>
                )}
              </div>

              {/* card content */}
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-lg font-semibold leading-tight">{ad.title}</h2>
                    <p className="text-xs text-gray-500 mt-1">{ad.category || "General"}</p>
                  </div>

                  {/* options menu button */}
                  <div className="relative">
                    <button
                      className="p-1 rounded hover:bg-gray-100"
                      onClick={() => setOptionsOpenFor(optionsOpenFor === ad.id ? null : ad.id)}
                      aria-label="options"
                    >
                      {/* simple 3-dot icon */}
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zm6 0a2 2 0 11-4 0 2 2 0 014 0zm6 0a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </button>

                    {optionsOpenFor === ad.id && (
                      <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-lg z-50">
                        <button
                          className="w-full text-left px-4 py-2 hover:bg-gray-50"
                          onClick={() => {
                            setEditData(ad);
                            setOptionsOpenFor(null);
                          }}
                        >
                          Edit
                        </button>
                        <button
                          className="w-full text-left px-4 py-2 hover:bg-gray-50 text-red-600"
                          onClick={() => handleDelete(ad.id)}
                        >
                          Delete
                        </button>
                        
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <p className="text-xl font-bold">₹ {ad.price}</p>
                    <p className="text-sm text-gray-500 mt-1">{ad.location || "India"}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">{ad.createdAt || ad.postedAt || "Unknown date"}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {editData && (
        <EditAdModal
          data={editData}
          close={() => setEditData(null)}
          refresh={fetchMyAds}
        />
      )}
    </div>
    </>
  );
};

export default MyAds;
