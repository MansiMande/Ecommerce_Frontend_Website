import { Fragment, useState } from "react";

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,
  Tab,
  TabGroup,
  TabList,
  TabPanel,
  TabPanels,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from "@headlessui/react";

import {
  Bars3Icon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

import { useNavigate } from "react-router-dom";
import AuthModal from "../../Auth/AuthModal";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../../State/Auth/Action";

/* ---------------- Navigation Data ---------------- */

const navigation = {
  categories: [
    {
      id: "women",
      name: "Women",
      sections: [
        {
          id: "clothing",
          name: "Clothing",
          items: [
            { name: "Tops", href: "#" },
            { name: "Dresses", href: "#" },
            { name: "Sarees", href: "#" },
            { name: "Gowns & Cholis", href: "#" },
            { name: "Jeans", href: "#" },
          ],
        },
      ],
    },
    {
      id: "men",
      name: "Men",
      sections: [
        {
          id: "clothing",
          name: "Clothing",
          items: [
            { name: "Jackets", href: "#" },
            { name: "T-Shirts", href: "#" },
            { name: "Mens kurta", href: "#" },
          ],
        },
      ],
    },
    {
      id: "children",
      name: "Children",
      sections: [
        {
          id: "clothing",
          name: "Clothing",
          items: [
            { name: "Girls Clothes", href: "#" },
            { name: "Boys Clothes", href: "#" },
          ],
        },
      ],
    },
  ],
};

export default function Navigation({ setUser }) {
  const [open, setOpen] = useState(false);
  const [openAuthModal, setOpenAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState("login");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const auth = useSelector((state) => state.auth);
  const user = auth?.user;

  /* ✅ SAFE AVATAR LETTER (MAIN FIX) */
  const avatarLetter =
    user && user.email
      ? user.email[0].toUpperCase()
      : "U";

  const handleCategorySelect = (category, item) => {
    navigate(`/products?category=${category}&type=${item}`);
  };

  const handleOpen = () => {
    setAuthMode("login");
    setOpenAuthModal(true);
  };

  const handleClose = () => {
    setOpenAuthModal(false);
  };

  const handleProfile = () => navigate("/profile");
  const handleOrders = () => navigate("/account/orders");
  const handleHome = () => navigate("/");

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="bg-gray-50 z-50">
      {/* ================= MOBILE MENU ================= */}

      <Dialog open={open} onClose={setOpen} className="relative z-40 lg:hidden">
        <DialogBackdrop className="fixed inset-0 bg-black/40 backdrop-blur-sm" />

        <div className="fixed inset-0 flex">
          <DialogPanel className="w-full max-w-xs bg-white/95 backdrop-blur-xl shadow-2xl border-r transition-all duration-300">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="font-semibold text-gray-700">Menu</h2>
              <button onClick={() => setOpen(false)}>
                <XMarkIcon className="size-5 text-gray-500 hover:text-black transition" />
              </button>
            </div>

            <TabGroup>
              <TabList className="flex space-x-6 px-4 border-b">
                {navigation.categories.map((cat) => (
                  <Tab
                    key={cat.name}
                    className="py-3 font-medium text-gray-600 data-[selected]:text-indigo-600"
                  >
                    {cat.name}
                  </Tab>
                ))}
              </TabList>

              <TabPanels as={Fragment}>
                {navigation.categories.map((cat) => (
                  <TabPanel key={cat.name} className="p-5">
                    {cat.sections.map((section) => (
                      <div key={section.name}>
                        <p className="font-semibold text-gray-800">
                          {section.name}
                        </p>

                        <ul className="mt-4 space-y-3">
                          {section.items.map((item) => (
                            <li key={item.name}>
                              <a className="text-gray-500 hover:text-indigo-600 transition cursor-pointer">
                                {item.name}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </TabPanel>
                ))}
              </TabPanels>
            </TabGroup>
          </DialogPanel>
        </div>
      </Dialog>

      {/* ================= DESKTOP NAV ================= */}

      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl shadow-md border-b border-gray-100">
        <nav className="mx-auto max-w-7xl px-6">
          <div className="flex h-16 items-center">
            {/* Mobile button */}
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition"
            >
              <Bars3Icon className="size-6 text-gray-700" />
            </button>

            {/* Logo */}
            <div
              onClick={handleHome}
              className="ml-4 flex items-center gap-2 cursor-pointer transition duration-300 hover:scale-105"
            >
              <span className="text-2xl">🛍️</span>

              <h1 className="text-2xl font-black tracking-wide bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-600 bg-clip-text text-transparent">
                Shopora
              </h1>
            </div>

            {/* Categories */}
            <PopoverGroup className="ml-12 hidden lg:flex space-x-10">
              {navigation.categories.map((category) => (
                <Popover key={category.name} className="relative">
                  {({ close }) => (
                    <>
                      <PopoverButton className="relative text-sm font-semibold text-gray-700 hover:text-indigo-600 transition after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-indigo-600 after:transition-all hover:after:w-full focus:outline-none">
                        {category.name}
                      </PopoverButton>

                      <PopoverPanel
                        className="
    absolute left-1/2 top-full -translate-x-1/2
    mt-5 w-80
    rounded-3xl
    bg-white/80 backdrop-blur-2xl
    shadow-[0_20px_60px_rgba(0,0,0,0.12)]
    ring-1 ring-gray-200/60
    p-6
    transition-all duration-300 ease-out
    data-[closed]:opacity-0
    data-[closed]:translate-y-3
   
  "
                      >
                        {/* top glow line */}
                        <div className="absolute inset-x-6 -top-[1px] h-[2px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-70" />

                        <div className="space-y-5">
                          {category.sections.map((section) => (
                            <div key={section.name}>
                              {/* Section Title */}
                              <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
                                {section.name}
                              </p>

                              {/* Items */}
                              <ul className="mt-4 space-y-2">
                                {section.items.map((item) => (
                                  <li key={item.name}>
                                    <button
                                      onClick={() => {
                                        handleCategorySelect(category.id, item.name);
                                        close();
                                      }}
                                      className="
                  group w-full flex items-center justify-between
                  px-4 py-2.5
                  rounded-xl
                  text-sm font-medium
                  text-gray-600
                  hover:text-indigo-600
                  hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50
                  transition-all duration-200
                "
                                    >
                                      {item.name}

                                      {/* Arrow animation */}
                                      <span className="opacity-0 translate-x-[-6px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-indigo-500">
                                        →
                                      </span>
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </PopoverPanel>
                    </>
                  )}
                </Popover>
              ))}
            </PopoverGroup>

            {/* RIGHT SIDE */}
            <div className="ml-auto flex items-center space-x-6">
              <MagnifyingGlassIcon className="size-6 text-gray-500 cursor-pointer hover:text-indigo-600 transition" />

              <div className="flex items-center cursor-pointer hover:text-indigo-600 transition">
                <ShoppingBagIcon className="size-6 text-gray-500" />
              </div>

              {/* USER */}
              {user ? (
                <Menu as="div" className="relative">
                  <MenuButton className="flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold shadow-md hover:scale-105 hover:shadow-lg transition-all duration-200">
                    {avatarLetter}
                  </MenuButton>

                  <MenuItems className="absolute right-0 mt-3 w-48 rounded-xl bg-white shadow-xl ring-1 ring-black/5 overflow-hidden">
                    <div className="py-2">
                      <MenuItem>
                        {({ active }) => (
                          <button
                            onClick={handleProfile}
                            className={`${active && "bg-gray-100"} w-full text-left px-4 py-2 text-sm`}
                          >
                            Profile
                          </button>
                        )}
                      </MenuItem>

                      <MenuItem>
                        {({ active }) => (
                          <button
                            onClick={handleOrders}
                            className={`${active && "bg-gray-100"} w-full text-left px-4 py-2 text-sm`}
                          >
                            My Orders
                          </button>
                        )}
                      </MenuItem>

                      <MenuItem>
                        {({ active }) => (
                          <button
                            onClick={handleLogout}
                            className={`${active && "bg-gray-100"} w-full text-left px-4 py-2 text-sm text-red-600`}
                          >
                            Logout
                          </button>
                        )}
                      </MenuItem>
                    </div>
                  </MenuItems>
                </Menu>
              ) : (
                <span
                  onClick={handleOpen}
                  className="cursor-pointer text-sm font-semibold text-gray-700 relative transition duration-300 hover:text-indigo-600 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-indigo-600 after:transition-all hover:after:w-full"
                >
                  Signin
                </span>
              )}
            </div>
          </div>
        </nav>
      </header>

      <AuthModal
        handleClose={handleClose}
        open={openAuthModal}
        authMode={authMode}
        setAuthMode={setAuthMode}
      />
    </div>
  );
}