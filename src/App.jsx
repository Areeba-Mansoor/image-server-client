import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./App.css";

function App() {

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };

  const handleImage = (e) => {

    setForm({
      ...form,
      image: e.target.files[0],
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    const formData = new FormData();

    formData.append("name", form.name);
    formData.append("description", form.description);
    formData.append("price", form.price);
    formData.append("image", form.image);

    try {

      const res = await axios.post(
        "https://image-uploder-server.vercel.app/api/product",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      // ✅ SUCCESS ALERT
      Swal.fire({
        title: "Product Uploaded!",
        text: res.data.message,
        icon: "success",

        showConfirmButton: true,
        confirmButtonText: "Awesome!",

        timer: 3000,
        timerProgressBar: true,

        toast: false,
        position: "center",

        background: "#1e1e2f",
        color: "#fff",

        confirmButtonColor: "#3085d6",

        showClass: {
          popup: `
            animate__animated
            animate__fadeInDown
            animate__faster
          `,
        },

        hideClass: {
          popup: `
            animate__animated
            animate__fadeOutUp
            animate__faster
          `,
        },
      });

      setForm({
        name: "",
        description: "",
        price: "",
        image: "",
      });

    } catch (error) {

      // ❌ ERROR ALERT
      Swal.fire({
        title: "Upload Failed!",
        text: "Something went wrong",
        icon: "error",

        showConfirmButton: true,
        confirmButtonText: "Try Again",

        timer: 3000,
        timerProgressBar: true,

        position: "center",

        background: "#2b0b0b",
        color: "#fff",

        confirmButtonColor: "#d33",

        showClass: {
          popup: `
            animate__animated
            animate__fadeInDown
            animate__faster
          `,
        },

        hideClass: {
          popup: `
            animate__animated
            animate__fadeOutUp
            animate__faster
          `,
        },
      });

      console.log(error);

    }

  };

  return (

    <div className="form-container">

      <h2>Upload Product</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter product name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="description"
          placeholder="Enter product description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Enter product price"
          value={form.price}
          onChange={handleChange}
          required
        />

        <input
          type="file"
          name="image"
          onChange={handleImage}
          required
        />

        <button type="submit">
          Submit
        </button>

      </form>

    </div>

  );

}

export default App;