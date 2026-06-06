import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import api from "../../api/axios";

export default function ComplaintDetail() {

  const { id } = useParams();

  const [complaint, setComplaint] = useState(null);

  useEffect(() => {

    fetchComplaint();

  }, []);

  const fetchComplaint = async () => {

    try {

      const res = await api.get(`/auth/complaints/${id}`);

      setComplaint(res.data);

    } catch (err) {

      console.log(err);
    }
  };

  if (!complaint) {

    return <h1>Loading...</h1>;
  }

  return (

    <div className="p-6 bg-white shadow rounded-2xl">

      <h1 className="mb-4 text-2xl font-bold">
        Complaint Detail
      </h1>

      <div className="space-y-4">

        <div>

          <h2 className="font-semibold">
            Category
          </h2>

          <p>
            {complaint.category?.name}
          </p>

        </div>

        <div>

          <h2 className="font-semibold">
            Description
          </h2>

          <p>
            {complaint.description}
          </p>

        </div>

        <div>

          <h2 className="font-semibold">
            Status
          </h2>

          <span className="px-3 py-1 bg-gray-100 rounded-full">

            {complaint.status?.name}

          </span>

        </div>

      </div>

    </div>
  );
}
