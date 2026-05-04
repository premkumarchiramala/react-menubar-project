import {
  FaHome,
  FaUser,
  FaCog,
  FaEnvelope,
  FaChevronDown,
} from "react-icons/fa";

export const SidebarData = [
  {
    title: "Home",
    icon: <FaHome />,
  },
  {
    title: "Profile",
    icon: <FaUser />,
  },
  {
    title: "Messages",
    icon: <FaEnvelope />,
  },
  {
    title: "Settings",
    icon: <FaCog />,
    submenu: [
      {
        title: "Account",
      },
      {
        title: "Privacy",
      },
    ],
  },
];