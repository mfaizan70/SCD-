import React from 'react'

export default function page() {
  return (
    <>
      <style>{`
        body, html {
          margin: 0;
          padding: 0;
          height: 100%;
          font-family: Arial;
          overflow-x: hidden;
        }

        .wrapper {
          display: flex;
          min-height: 100vh;
        }

        .sidebar {
          width: 10%;
          background: red;
        }

        .main {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .header {
          display: flex;
          height: 140px;
        }

        .logo-area {
          width: 20%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo-area img {
          max-width: 140px;
        }

        .banner-area {
          width: 80%;
          background-image: url('https://thumbs.dreamstime.com/z/online-shopping-e-commerce-concept-banner-background-flat-design-57741893.jpg');
          background-size: 100% 125%;
          background-repeat: no-repeat;
          background-position: center top;
        }

        .nav-bar {
          background: black;
          padding: 12px 0;
        }

        .nav-bar a {
          color: white;
          text-decoration: none;
          padding: 0 25px;
          font-weight: bold;
        }

        .content {
          display: flex;
          flex: 1;
        }

        .left-box {
          width: 32%;
          background: #00802b;
          color: white;
          padding: 10px;
        }

        .right-box {
          width: 68%;
          background: #ffa64d;
          color: white;
          padding: 10px;
        }

        .footer {
          background: #1a1aff;
          color: white;
          height: 80px;
          padding: 15px;
        }
      `}</style>

      <div className="wrapper">
        {/* Left Sidebar */}
        <div className="sidebar"></div>

        {/* Main Section */}
        <div className="main">

          {/* Header */}
          <div className="header">
            <div className="logo-area">
              <img src="https://logodix.com/logo/2121756.png" alt="Logo" />
            </div>
            <div className="banner-area"></div>
          </div>

          {/* Navigation */}
          <div className="nav-bar">
            <a href="#">Home</a>
            <a href="#">About Us</a>
            <a href="#">Products</a>
            <a href="#">Contact Us</a>
          </div>

          {/* Content */}
          <div className="content">
            <div className="left-box">left</div>
            <div className="right-box">right</div>
          </div>

          {/* Footer */}
          <div className="footer">
            Footer Section
          </div>

        </div>

        {/* Right Sidebar */}
        <div className="sidebar"></div>
      </div>
    </>
  )
}

