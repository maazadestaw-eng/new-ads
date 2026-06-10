import React, { useContext, useState } from "react";
import axios from "axios";
import { AuthContext } from "../../../contexts/AuthContext";

const Targeting = () => {
  const { user } = useContext(AuthContext);
  const [form, setForm] = useState({
    title: "",
    description: "",
    budget: "",
    platform: "Website",
    adContent: "",
    startDate: "",
    endDate: "",
    region: "",
    ageGroup: "",
    gender: ""
  });

  const regions = ["Addis Ababa", "Amhara", "Oromia"];
  const ageGroups = ["18-25", "26-35", "36-50"];
  const genders = ["Male", "Female", "All"];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user?._id) {
      alert("Please login before submitting targeting.");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/campaigns", {
        ...form,
        advertiser: user._id
      });

      alert("Campaign + Targeting submitted 🚀");

      setForm({
        title: "",
        description: "",
        budget: "",
        platform: "Website",
        adContent: "",
        startDate: "",
        endDate: "",
        region: "",
        ageGroup: "",
        gender: ""
      });

    } catch (err) {
      console.log(err.response?.data || err.message);
      alert(err.response?.data?.message || "Failed to submit targeting.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <form onSubmit={handleSubmit}>
          <h4 style={styles.subtitle}>🎯 Targeting</h4>

          <input
            style={styles.input}
            type="text"
            name="title"
            placeholder="Campaign Title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <textarea
            style={styles.textarea}
            name="description"
            placeholder="Campaign Description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <input
            style={styles.input}
            type="number"
            name="budget"
            placeholder="Budget"
            value={form.budget}
            onChange={handleChange}
            required
          />

          <select style={styles.input} name="platform" value={form.platform} onChange={handleChange}>
            <option value="Website">Website</option>
            <option value="TV">TV</option>
            <option value="Radio">Radio</option>
          </select>

          <select style={styles.input} name="region" value={form.region} onChange={handleChange}>
            <option value="">Select Region</option>
            {regions.map((r) => <option key={r}>{r}</option>)}
          </select>

          <select style={styles.input} name="ageGroup" value={form.ageGroup} onChange={handleChange}>
            <option value="">Age Group</option>
            {ageGroups.map((a) => <option key={a}>{a}</option>)}
          </select>

          <select style={styles.input} name="gender" value={form.gender} onChange={handleChange}>
            {genders.map((g) => <option key={g}>{g}</option>)}
          </select>

          <input style={styles.input} type="date" name="startDate" value={form.startDate} onChange={handleChange} />

          <input style={styles.input} type="date" name="endDate" value={form.endDate} onChange={handleChange} />

          <textarea style={styles.textarea} name="adContent" placeholder="Ad Content" value={form.adContent} onChange={handleChange} />

          <button style={styles.button} type="submit">
            🚀 Submit targeting
          </button>
        </form>
      </div>
    </div>
  );
};

export default Targeting;

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "#5a6d8a"
  },
  card: {
    background: "#e0d7d7",
    padding: "25px",
    borderRadius: "12px",
    width: "100%",
    maxWidth: "500px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333"
  },
  subtitle: {
    marginTop: "15px",
    marginBottom: "10px",
    color: "#555"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none"
  },
  textarea: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    minHeight: "80px"
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px"
  }
};