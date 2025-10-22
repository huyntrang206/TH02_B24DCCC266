// StudentDetail.tsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

interface Student {
  id: number;
  name: string;
  email: string;
  address: { street: string; city: string };
}

const StudentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);
    axios
      .get<Student>(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => setStudent(res.data))
      .catch((err) => setError(err?.message || "Lỗi khi gọi API"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Đang tải chi tiết...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!student) return <p>Không tìm thấy sinh viên.</p>;

  return (
    <div>
      <h2>Thông tin chi tiết sinh viên</h2>
      <p>
        <strong>Họ tên:</strong> {student.name}
      </p>
      <p>
        <strong>Email:</strong> {student.email}
      </p>
      <p>
        <strong>Địa chỉ:</strong> {student.address.street}, {student.address.city}
      </p>
    </div>
  );
};

export default StudentDetail;
