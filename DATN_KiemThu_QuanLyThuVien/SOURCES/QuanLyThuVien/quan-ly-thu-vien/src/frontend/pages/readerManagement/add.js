import { Link } from "react-router-dom";
import { useState } from "react";
import apiReader from "../../../api/apiReader";
import { useNavigate } from "react-router-dom";

function AddReaderManagement() {
  const [readername, setReaderName] = useState("");
  const [gender, setGender] = useState("Male"); // Đặt giá trị mặc định
  const [birthday, setBirthday] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [mssv, setMssv] = useState("");
  const navigate = useNavigate();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Kiểm tra định dạng email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Email không hợp lệ");
      return;
    }

    // Kiểm tra số điện thoại
    const phoneRegex = /^\d{10,11}$/;
    if (!phoneRegex.test(phone)) {
      alert("Số điện thoại không hợp lệ");
      return;
    }

    // Chuẩn bị dữ liệu gửi lên server
    const readerData = {
      doc_gia_name: readername,
      gender: gender,
      birthday: new Date(birthday).toISOString(), // Chuyển đổi định dạng ngày
      address: address,
      phone: phone,
      email: email,
      mssv: mssv,
      sts: "1", // Chuyển sang string theo dữ liệu mẫu
    };

    try {
      const res = await apiReader.createReader({ data: readerData });
      console.log("Response:", res);
      alert("Thêm độc giả thành công");
      navigate("/QuanLyDocGia/1");
    } catch (err) {
      console.log("Error details:", err.response?.data || err.message);
      alert(`Lỗi: ${err.response?.data?.message || "Không thể thêm độc giả"}`);
    }
  };

  return (
    <div>
      <h3>
        <strong>Thêm độc giả</strong>
      </h3>
      <div className="form-container">
        <form className="styled-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="readerName">Tên độc giả</label>
            <input
              type="text"
              value={readername}
              onChange={(e) => setReaderName(e.target.value)}
              id="readerName"
              name="readerName"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="studentID">Mã sinh viên</label>
            <input
              type="text"
              value={mssv}
              onChange={(e) => setMssv(e.target.value)}
              id="studentID"
              name="studentID"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="gender">Giới tính</label>
            <select
              id="gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              name="gender"
              required
            >
              <option value="Male">Nam</option>
              <option value="Female">Nữ</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="dob">Ngày sinh</label>
            <input
              type="date"
              value={birthday}
              onChange={(e) => setBirthday(e.target.value)}
              id="dob"
              name="dob"
              required
              max={new Date().toISOString().split('T')[0]} // Ngày không vượt quá hiện tại
            />
          </div>
          <div className="form-group">
            <label htmlFor="address">Địa chỉ</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              id="address"
              name="address"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Số điện thoại</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              id="phone"
              name="phone"
              required
              pattern="\d{10,11}"
              title="Số điện thoại 10-11 chữ số"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              id="email"
              name="email"
              required
            />
          </div>
          <div className="form-actions">
            <Link to="/QuanLyDocGia">
              <button type="button" className="btn">
                Quay lại
              </button>
            </Link>
            <button type="submit" className="btn primary">
              Tạo độc giả mới
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddReaderManagement;