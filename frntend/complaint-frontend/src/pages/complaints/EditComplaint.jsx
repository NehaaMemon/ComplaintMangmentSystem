import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import api from "../../api/axios";
import { Toaster } from "react-hot-toast";

export default function EditComplaint() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    category_id: "",
    description: "",
  });

  useEffect(() => {

    fetchComplaint();

  }, []);

  const fetchComplaint = async () => {

    try {

      const res = await api.get(`/complaints/${id}`);

      setFormData({
        category_id: res.data.category_id,
        description: res.data.description,
      });

    } catch (err) {

      console.log(err);
    }
  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.put(
        `/complaints/${id}`,
        formData
      );

      Toaster.success("Complaint Updated");

      navigate("/complaints");

    } catch (err) {

      console.log(err);
    }
  };

  return (

    <div className="p-6 bg-white shadow rounded-2xl">

      <h1 className="mb-6 text-2xl font-bold">
        Edit Complaint
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <textarea
          rows="5"
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="w-full p-3 border rounded-xl"
        />

        <button
          className="px-6 py-3 text-white bg-yellow-500 rounded-xl"
        >
          Update Complaint
        </button>

      </form>

    </div>
  );
}
