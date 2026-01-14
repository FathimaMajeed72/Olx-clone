import React, { useState } from "react";
import { Modal, ModalBody } from "flowbite-react";
import { doc, updateDoc } from "firebase/firestore";
import { firestore } from "../Firebase/Firebase";
import Input from "../Input/Input";

const EditAdModal = ({ data, close, refresh }) => {
  const [title, setTitle] = useState(data.title);
  const [category, setCategory] = useState(data.category);
  const [price, setPrice] = useState(data.price);
  const [description, setDescription] = useState(data.description);
  const [loading, setLoading] = useState(false);

  const updateAd = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await updateDoc(doc(firestore, "products", data.id), {
        title,
        category,
        price,
        description,
      });

      refresh();
      close();
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update ad");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={true} onClose={close} size="md" popup={true}
      theme={{
        "content": {
          "base": "relative w-full p-4 md:h-auto",
          "inner": "relative flex max-h-[90dvh] flex-col rounded-lg bg-white shadow",
        },
      }}
    >
      <ModalBody className="p-6 bg-white rounded-md">

        <h2 className="font-bold text-xl mb-4">Edit Ad</h2>

        <form onSubmit={updateAd}>
          <Input setInput={setTitle} placeholder="Title" defaultValue={title} />
          <Input setInput={setCategory} placeholder="Category" defaultValue={category} />
          <Input setInput={setPrice} placeholder="Price" defaultValue={price} />
          <Input setInput={setDescription} placeholder="Description" defaultValue={description} />

          {loading ? (
            <p className="mt-4 text-center">Updating...</p>
          ) : (
            <button
              type="submit"
              className="w-full mt-4 p-2 bg-teal-600 text-white rounded"
            >
              Update Ad
            </button>
          )}
        </form>

      </ModalBody>
    </Modal>
  );
};

export default EditAdModal;
