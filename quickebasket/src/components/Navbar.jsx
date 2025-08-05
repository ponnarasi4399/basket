import React, { useState } from "react";
import { Input, Button, Dropdown, Space } from "antd";
import { DownOutlined, UserOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleMenuClick = ({ key }) => {
    setOpen(false);
    if (key === "login") navigate("/login");
    else if (key === "signup") navigate("/signup");
    else if (key === "profile") navigate("/profile");
    else if (key === "orders") navigate("/orders");
    else if (key === "wishlist") navigate("/wishlist");
    else if (key === "rewards") navigate("/rewards");
    else if (key === "giftcards") navigate("/giftcards");
  };

  const items = [
    { label: "Login", key: "login" },
    { label: "New Customer? Sign Up", key: "signup" },
    { type: "divider" },
    { label: "My Profile", key: "profile" },
    { label: "Orders", key: "orders" },
    { label: "Wishlist", key: "wishlist" },
    { label: "Rewards", key: "rewards" },
    { label: "Gift Cards", key: "giftcards" },
  ];

  return (
    <div className="navbar">
      <div className="navbar-left">
        <h2 className="logo" onClick={() => navigate("/")}>QuickBasket</h2>
      </div>

      <div className="navbar-middle">
        <Input.Search placeholder="Search for products" enterButton />
      </div>

      <div className="navbar-right">
        <Dropdown
          menu={{ items, onClick: handleMenuClick }}
          trigger={['click']}
          open={open}
          onOpenChange={(flag) => setOpen(flag)}
        >
          <Button icon={<UserOutlined />} >
            Login <DownOutlined />
          </Button>
        </Dropdown>

        <Button icon={<ShoppingCartOutlined />} onClick={() => navigate("/cart")}>
          Cart
        </Button>
      </div>
    </div>
  );
}
