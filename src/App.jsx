import React from "react";
import "./index.scss";
import Picture from './assets/Picture.svg';
import Logo from './assets/Logo.svg';
import Nocheckbox from './assets/Nocheckbox.svg';
import Eye from './assets/Eye.svg';

export default function App() {
  return (
    <div className="page">
      <div className="left">
        <img className="left-img" src={Picture} alt="Hình nền" />
      </div>

      {/* Right panel */}
      <div className="right">
        <div className="card">
          <div className="logo">
            <img src={Logo} alt="Navi Software" className="logo"/>           
          </div>

          <div className="login">Đăng nhập</div>

          <div className="form">
            <div>
              <div className="label">
                Tên đăng nhập
              </div>
              <div className="control">
                <input
                  id="username"
                  className="input"
                  type="text"
                  placeholder="Nhập..."
                />
                <img src={Eye} alt="" className="eye" />
              </div>
            </div>

            <div>
              <div className="label">
                Mật khẩu
              </div>
              <div className="control">
                <input
                  id="password"
                  className="input"
                  placeholder="Nhập..."
                />
                <img src={Eye} alt="" className="eye" />
              </div>
            </div>

            <div className="row">
              <div className="checkbox">
                <img src={Nocheckbox} alt="" className="nocheckbox"/>
                <span className="save">Lưu</span>
              </div>
              <div className="forgot">Quên mật khẩu?</div>
            </div>

            <div className="btn-primary">Đăng nhập</div>
          </div>
        </div>
        <div className="links">
            <div className="link">Chỉnh sửa thông tin</div>
            <div className="link">Tra cứu STK</div>
            <div className="link">Liên hệ hỗ trợ</div>
            <div className="link">Công bố rủi ro</div>
        </div>
      </div>
    </div>
  );
}
