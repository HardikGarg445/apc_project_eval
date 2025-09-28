import React, { useEffect, useState } from "react";
import {
  getAllRestaurants,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
} from "../config/api";

const initialForm = {
  name: "",
  description: "",
  cuisineType: "",
  openingHours: "",
  images: "",
  address: {
    street: "",
    city: "",
    state: "",
    zipCode: ""
  },
  contactInformation: {
    phone: "",
    email: ""
  }
};

const RestaurantCrud = ({ jwt }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchRestaurants = async () => {
    setLoading(true);
    try {
      const res = await getAllRestaurants(jwt);
      setRestaurants(res.data);
    } catch (err) {
      setError("Failed to fetch restaurants");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRestaurants();
    // eslint-disable-next-line
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("address.")) {
      setForm({ ...form, address: { ...form.address, [name.split(".")[1]]: value } });
    } else if (name.startsWith("contactInformation.")) {
      setForm({ ...form, contactInformation: { ...form.contactInformation, [name.split(".")[1]]: value } });
    } else if (name === "images") {
      setForm({ ...form, images: value });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    // Convert images string to array
    const submitForm = { ...form, images: form.images ? form.images.split(",").map(s => s.trim()) : [] };
    try {
      if (editingId) {
        await updateRestaurant(editingId, submitForm, jwt);
      } else {
        await createRestaurant(submitForm, jwt);
      }
      setForm(initialForm);
      setEditingId(null);
      fetchRestaurants();
    } catch (err) {
      setError("Failed to save restaurant");
    }
  };

  const handleEdit = (r) => {
    setForm({
      name: r.name || "",
      description: r.description || "",
      cuisineType: r.cuisineType || "",
      openingHours: r.openingHours || "",
      images: r.images ? r.images.join(", ") : "",
      address: r.address || { street: "", city: "", state: "", zipCode: "" },
      contactInformation: r.contactInformation || { phone: "", email: "" }
    });
    setEditingId(r.id);
  };

  const handleDelete = async (id) => {
    setError("");
    try {
      await deleteRestaurant(id, jwt);
      fetchRestaurants();
    } catch (err) {
      setError("Failed to delete restaurant");
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: "2rem auto" }}>
      <h2>Restaurant CRUD</h2>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <form onSubmit={handleSubmit} style={{ marginBottom: 24 }}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
        <input name="cuisineType" placeholder="Cuisine Type" value={form.cuisineType} onChange={handleChange} required />
        <input name="openingHours" placeholder="Opening Hours" value={form.openingHours} onChange={handleChange} />
        <input name="images" placeholder="Images (comma separated URLs)" value={form.images} onChange={handleChange} />
        <input name="address.street" placeholder="Street" value={form.address.street} onChange={handleChange} />
        <input name="address.city" placeholder="City" value={form.address.city} onChange={handleChange} />
        <input name="address.state" placeholder="State" value={form.address.state} onChange={handleChange} />
        <input name="address.zipCode" placeholder="Zip Code" value={form.address.zipCode} onChange={handleChange} />
        <input name="contactInformation.phone" placeholder="Phone" value={form.contactInformation.phone} onChange={handleChange} />
        <input name="contactInformation.email" placeholder="Contact Email" value={form.contactInformation.email} onChange={handleChange} />
        <button type="submit">{editingId ? "Update" : "Create"}</button>
        {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(initialForm); }}>Cancel</button>}
      </form>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <table border="1" cellPadding="8" style={{ width: "100%" }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Cuisine Type</th>
              <th>Opening Hours</th>
              <th>Images</th>
              <th>Address</th>
              <th>Contact</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {restaurants.map((r) => (
              <tr key={r.id}>
                <td>{r.name}</td>
                <td>{r.description}</td>
                <td>{r.cuisineType}</td>
                <td>{r.openingHours}</td>
                <td>{r.images && r.images.join(", ")}</td>
                <td>{r.address ? `${r.address.street}, ${r.address.city}, ${r.address.state}, ${r.address.zipCode}` : ""}</td>
                <td>{r.contactInformation ? `${r.contactInformation.phone}, ${r.contactInformation.email}` : ""}</td>
                <td>
                  <button onClick={() => handleEdit(r)}>Edit</button>
                  <button onClick={() => handleDelete(r.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default RestaurantCrud;
