import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import apiRole from "../../../api/apiRole";
import apiSystem from "../../../api/apiSystem";
import { useNavigate } from "react-router-dom";

function AddSystemManagement() {
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [conPass, setConPass] = useState("");
  const [email, setEmail] = useState("");
  const [roleId, setRoleId] = useState("");
  const [roleName, setRoleName] = useState("");
  const [roles, setRoles] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Reset lỗi trước khi kiểm tra
    setError("");
    
    // Kiểm tra mật khẩu trùng khớp
    if (conPass !== password) {
      setError("Mật khẩu không trùng khớp");
      return;
    }
    
    // Kiểm tra định dạng email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Email không hợp lệ");
      return;
    }
    
    // Kiểm tra đã chọn vai trò
    if (!roleId || !roleName) {
      setError("Vui lòng chọn vai trò");
      return;
    }

    try {
      const userData = {
        data: { // Thêm cấu trúc data theo Strapi
          user_name: username,
          email: email,
          password: password,
          vai_tro_name: roleName,
          vai_tro_documentId: roleId,
        }
      };
      
      console.log("user Data", userData);
      const response = await apiSystem.createSystemAccount(userData);
      
      if (response.data) {
        alert("Tạo mới tài khoản thành công");
        navigate("/QuanLyHeThong"); // Chuyển hướng sau khi thành công
      } else {
        setError("Tạo tài khoản thất bại: " + (response.error?.message || "Lỗi không xác định"));
      }
    } catch (err) {
      console.error("Error:", err);
      
      // Xử lý lỗi chi tiết hơn
      if (err.response?.data?.error) {
        setError(`Lỗi: ${err.response.data.error.message}`);
      } else if (err.message) {
        setError(`Lỗi: ${err.message}`);
      } else {
        setError("Đã xảy ra lỗi khi tạo tài khoản");
      }
    }
  };

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const res = await apiRole.getAll();
        const roleData = res.data.map((item) => ({
          id: item.id,
          documentId: item.documentId,
          name: item.vai_tro_name
        }));
        
        setRoles(roleData);
        console.log("Roles:", roleData);
        
        // Chọn vai trò đầu tiên làm mặc định
        if (roleData.length > 0) {
          setRoleId(roleData[0].documentId);
          setRoleName(roleData[0].name);
        }
      } catch (err) {
        console.error("Lỗi khi tải vai trò:", err);
        setError("Không thể tải danh sách vai trò");
      }
    };

    fetchRoles();
  }, []);

  const handleRoleChange = (e) => {
    const selectedId = e.target.value;
    const selectedRole = roles.find(role => role.documentId === selectedId);
    
    if (selectedRole) {
      setRoleId(selectedId);
      setRoleName(selectedRole.name);
    }
  };

  return (
    <div>
      <h3>
        <strong>Tạo mới tài khoản</strong>
      </h3>
      
      {error && (
        <div className="error-message" style={{ color: "red", marginBottom: "15px" }}>
          {error}
        </div>
      )}
      
      <form className="styled-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Tên tài khoản:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUserName(e.target.value)}
            id="username"
            name="username"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            id="email"
            name="email"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Mật khẩu:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            id="password"
            name="password"
            required
            minLength={6}
          />
        </div>
        <div className="form-group">
          <label htmlFor="confirmPassword">Xác nhận mật khẩu:</label>
          <input
            type="password"
            value={conPass}
            onChange={(e) => setConPass(e.target.value)}
            id="confirmPassword"
            name="confirmPassword"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="role">Chọn vai trò:</label>
          <select
            id="role"
            value={roleId}
            onChange={handleRoleChange}
            name="role"
            required
          >
            {roles.map((role) => (
              <option key={role.documentId} value={role.documentId}>
                {role.name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-actions">
          <Link to="/QuanLyHeThong/1">
            <button type="button" className="btn-quaylai">
              Quay lại
            </button>
          </Link>
          <button type="submit" className="btn primary">
            Tạo Tài khoản
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddSystemManagement;