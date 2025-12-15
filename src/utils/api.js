// src/utils/api.js
import axios from "axios";

const BASE_URL = "http://127.0.0.1:5000";

// Send FormData instead of JSON
export async function analyzeResume(formData) {
  try {
    const res = await axios.post(`${BASE_URL}/match`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data;
  } catch (err) {
    console.error("API Error:", err);
    throw err;
  }
}
