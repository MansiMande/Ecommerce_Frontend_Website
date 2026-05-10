'use client'

import { mens_kurta } from "../../Data/MensKurta";
import { Jackets } from "../../Data/Men/Jackets";
import { T_Shirts } from "../../Data/Men/T_Shirts";
import { Dresses } from "../../Data/Women/Dresses";
import { GownsAndCholi } from "../../Data/Women/GownsAndCholi";
import { Jeans } from "../../Data/Women/Jeans";
import { Sarees } from "../../Data/Women/Sarees";
import { Tops } from "../../Data/Women/Tops";

import { BoysClothes } from "../../Data/Children/BoysClothes";
import { GirlsClothes } from "../../Data/Children/GirlsClothes";

import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Pagination from '@mui/material/Pagination';

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from "@headlessui/react";

import {
  XMarkIcon,
  FunnelIcon,
} from "@heroicons/react/24/outline";

import {
  ChevronDownIcon,
  PlusIcon,
  Squares2X2Icon,
} from "@heroicons/react/20/solid";

import ProductCard from "./ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { findProducts } from "../../../State/Product/ProductAction";

/* ---------------- FILTER DATA ---------------- */

export const color = [
  "white",
  "Black",
  "Red",
  "marun",
  "Being",
  "Pink",
  "Green",
  "Yellow",
];

export const filters = [
  {
    id: "color",
    name: "Color",
    options: [
      { value: "White", label: "White" },
      { value: "Beige", label: "Beige" },
      { value: "Blue", label: "Blue" },
      { value: "Brown", label: "Brown" },
      { value: "Green", label: "Green" },
      { value: "Pink", label: "Pink" },
      { value: "Purple", label: "Purple" },
      { value: "Yellow", label: "Yellow" },
      { value: "Red", label: "Red" },
      { value: "Black", label: "Black" },
    ],
  },
  {
    id: "size",
    name: "Size",
    options: [
      { value: "S", label: "S" },
      { value: "M", label: "M" },
      { value: "L", label: "L" },
    ],
  },

  {
    id: "price",
    name: "Price",
    options: [
      { value: "159-399", label: "₹159 To ₹399" },
      { value: "399-999", label: "₹399 To ₹999" },
      { value: "999-1999", label: "₹999 To ₹1999" },
      { value: "1999-2999", label: "₹1999 To ₹2999" },
      { value: "3999-4999", label: "₹3999 To ₹4999" },
    ],
  },
  {
    id: "disccout",
    name: "Discount Range",
    options: [
      { value: "10", label: "10% And Above" },
      { value: "20", label: "20% And Above" },
      { value: "30", label: "30% And Above" },
      { value: "40", label: "40% And Above" },
      { value: "50", label: "50% And Above" },
      { value: "60", label: "60% And Above" },
      { value: "70", label: "70% And Above" },
      { value: "80", label: "80% And Above" },
    ],
  },
  {
    id: "stock",
    name: "Availability",
    options: [
      { value: "in_stock", label: "In Stock" },
      { value: "out_of_stock", label: "Out Of Stock" },
    ],
  },
];

export const sortOptions = [
  { name: "Price: Low to High", query: "price_low", current: false },
  { name: "Price: High to Low", query: "price_high", current: false },
];

export default function Product() {

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const param = useParams();
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector(
    state => state.product) || {};

  /* ================= ALL PRODUCTS ================= */

  const allProducts = [
    ...mens_kurta,
    ...Jackets,
    ...T_Shirts,
    ...Dresses,
    ...GownsAndCholi,
    ...Jeans,
    ...Sarees,
    ...Tops,
    ...BoysClothes,
    ...GirlsClothes
  ].map((item, index) => ({
    ...item,
    id: item.id ?? index + 1   // ✅ auto-generate id if missing
  }));

  const decodedQueryString = decodeURIComponent(location.search);
  const searchparams = new URLSearchParams(decodedQueryString);
  const colorValue = searchparams.get("color");
  const sizeValue = searchparams.get("size");
  const priceValue = searchparams.get("price");
  const discountValue = searchparams.get("discount");
  const typeValue = location.search.includes("Gowns")
    ? "gowns_choli"
    : searchparams.get("type");
  const sortValue = searchparams.get("sort");
  const pageNumber = searchparams.get("page") || 1;
  const stock = searchparams.get("stock");

  /* ================= CATEGORY FROM NAVBAR ================= */

  const params = new URLSearchParams(location.search);

  const category = params.get("category");
  const type = params.get("type");

  console.log("Category:", category);
  console.log("Type:", type);

  /* ================= GET ACTIVE FILTER ================= */

  const getSelectedValues = (sectionId) => {
    const params = new URLSearchParams(location.search);
    const value = params.get(sectionId);
    return value ? value.split(",") : [];
  };

  /* ================= HANDLE FILTER ================= */

  const handleFilter = (value, sectionId) => {

    const params = new URLSearchParams(location.search);

    let values = params.get(sectionId)
      ? params.get(sectionId).split(",")
      : [];

    if (values.includes(value)) {
      values = values.filter((item) => item !== value);
    } else {
      values.push(value);
    }

    if (values.length > 0) {
      params.set(sectionId, values.join(","));
    } else {
      params.delete(sectionId);
    }

    navigate({
      pathname: location.pathname,
      search: `?${params.toString()}`,
    });
  };

  useEffect(() => {

    /* ---------- SAFE PRICE PARSING ---------- */

    let minPrice = 0;
    let maxPrice = 10000;

    if (priceValue && priceValue.includes("-")) {
      const priceArray = priceValue.split("-");

      minPrice = Number(priceArray[0]) || 0;
      maxPrice = Number(priceArray[1]) || 10000;
    }

    /* ---------- BUILD REQUEST DATA ---------- */

    const data = {
      category: type, // ✅ IMPORTANT (explained below)
      colors: colorValue ? colorValue.split(",") : [],
      sizes: sizeValue ? sizeValue.split(",") : [],
      minPrice,
      maxPrice,
      minDiscount: Number(discountValue) || 0,
      sort: sortValue || "price_low",
      pageNumber: Number(pageNumber) - 1,
      pageSize: 10,
      stock: stock
    };

    console.log("Sending API Data:", data); // ✅ DEBUG

    dispatch(findProducts(data));

  }, [
    type,
    colorValue,
    sizeValue,
    priceValue,
    discountValue,
    sortValue,
    pageNumber,
    stock
  ]);
  /* ================= CHECKED STATE ================= */

  const isChecked = (value, sectionId) => {
    return getSelectedValues(sectionId).includes(value);
  };

  /* ================= APPLY ALL FILTERS ================= */

  // ✅ get selected filters ONCE (outside filter)
  const selectedColors = getSelectedValues("color");
  const selectedSizes = getSelectedValues("size");
  const selectedPrices = getSelectedValues("price");
  const selectedDiscount = getSelectedValues("disccout"); // ✅ FIX spelling
  const selectedStock = getSelectedValues("stock");

  let largest = -Infinity;
  let smallest = Infinity;

  selectedPrices.forEach((range) => {
    const [min, max] = range.split("-").map(Number);

    if (min < smallest) smallest = min;
    if (max > largest) largest = max;
  });

  const highestDiscout = Math.max(...selectedDiscount.map(Number));

  const filteredProducts
    = allProducts.filter(item => {
      return (
        (!category || category.toLowerCase() === item?.topLavelCategory?.toLowerCase())
        && (
          !type ||
          (
            type.toLowerCase().includes("gowns")
              ? ["gowns", "choli"].includes(
                item?.thirdLavelCategory?.toLowerCase()
              )
              : type
                .toLowerCase()
                .replace(/\s|_|&/g, "") ===
              item?.thirdLavelCategory
                ?.toLowerCase()
                .replace(/\s|_/g, "")
          )
        )
        && (selectedColors.length === 0 || selectedColors.includes(item.color))
        && (selectedSizes.length === 0 || item.size?.some(size => selectedSizes.includes(size.name)))
        && (selectedPrices.length === 0 || (item.discountedPrice >= smallest && item.discountedPrice <= largest))
        && (selectedDiscount.length === 0 || item.discountPersent >= highestDiscout)
        && (selectedStock.length === 0 || ((selectedStock.includes("in_stock")) && item.quantity > 0) || (selectedStock.includes("out_of_stock") && item.quantity == 0))
      );
    });

  // const filteredProducts = mens_kurta.filter((item) => {

  //   /* CATEGORY + TYPE FILTER */
  //   if (category && item.gender?.toLowerCase() !== category.toLowerCase())
  //     return false;

  //   if (type && item.category?.toLowerCase() !== type.toLowerCase())
  //     return false;

  //   /* COLOR FILTER */
  //   if (
  //     selectedColors.length > 0 &&
  //     !selectedColors.includes(item.color?.toLowerCase())
  //   ) {
  //     return false;
  //   }

  //   /* SIZE FILTER */
  //   if (
  //     selectedSizes.length > 0 &&
  //     !selectedSizes.includes(item.size)
  //   ) {
  //     return false;
  //   }

  //   /* PRICE FILTER */
  //   if (selectedPrices.length > 0) {
  //     const priceMatch = selectedPrices.some((range) => {
  //       const [min, max] = range.split("-").map(Number);
  //       return (
  //         item.discountedPrice >= min &&
  //         item.discountedPrice <= max
  //       );
  //     });
  //     if (!priceMatch) return false;
  //   }

  //   /* DISCOUNT FILTER */
  //   if (selectedDiscount.length > 0) {
  //     const discountMatch = selectedDiscount.some(
  //       (d) => item.discountPersent >= Number(d)
  //     );

  //     if (!discountMatch) return false;
  //   }

  //   /* STOCK FILTER */
  //   if (selectedStock.length > 0) {
  //     if (selectedStock.includes("in_stock") && !item.inStock)
  //       return false;

  //     if (selectedStock.includes("out_of_stock") && item.inStock)
  //       return false;
  //   }

  //   return true;
  // });

  /* ================= PAGINATION ================= */

  const ITEMS_PER_PAGE = 9;

  // current page from URL
  const page = Number(pageNumber) || 1;

  // total pages
  const totalPages =
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE) || 1;

  // indexes
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;

  // products for current page
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    endIndex
  );

  // page change handler
  const handlePaginationchange = (event, value) => {
    const params = new URLSearchParams(location.search);
    params.set("page", value);

    navigate({
      pathname: location.pathname,
      search: `?${params.toString()}`,
    });
  };

  return (
    <div className="bg-white">

      {/* ================= MOBILE FILTER ================= */}

      <Dialog
        open={mobileFiltersOpen}
        onClose={setMobileFiltersOpen}
        className="relative z-40 lg:hidden"
      >
        <DialogBackdrop className="fixed inset-0 bg-black/25" />

        <div className="fixed inset-0 flex">
          <DialogPanel className="ml-auto w-full max-w-xs bg-white p-4 overflow-y-auto">

            <div className="flex justify-between mb-4">
              <h2 className="text-lg font-semibold">Filters</h2>

              <button onClick={() => setMobileFiltersOpen(false)}>
                <XMarkIcon className="size-6" />
              </button>
            </div>

            {filters.map((section) => (
              <Disclosure key={section.id}>
                <DisclosureButton className="flex justify-between w-full py-3 border-t">
                  {section.name}
                  <PlusIcon className="size-5 text-gray-400" />
                </DisclosureButton>

                <DisclosurePanel>
                  {section.options.map((option) => (
                    <label key={option.value} className="flex gap-2 py-1 text-sm">

                      <input
                        type="checkbox"
                        checked={isChecked(option.value, section.id)}
                        onChange={() =>
                          handleFilter(option.value, section.id)
                        }
                      />

                      {option.label}
                    </label>
                  ))}
                </DisclosurePanel>
              </Disclosure>
            ))}

          </DialogPanel>
        </div>
      </Dialog>

      {/* ================= MAIN ================= */}

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="flex justify-between items-center border-b pt-24 pb-6">

          <h1 className="text-4xl font-bold">
            {category
              ? `${category} / ${type?.toLowerCase().includes("gowns")
                ? "Gowns & Choli"
                : type
              }`
              : "Products"}
          </h1>

          <div className="flex items-center gap-4">
            <Menu as="div" className="relative">

              <MenuButton className="flex items-center gap-1 text-sm">
                Sort
                <ChevronDownIcon className="size-5 text-gray-400" />
              </MenuButton>

              <MenuItems className="absolute right-0 mt-2 w-40 bg-white shadow rounded-md">
                <MenuItem>
                  <p className="px-4 py-2 text-sm">Most Popular</p>
                </MenuItem>
              </MenuItems>

            </Menu>

            <Squares2X2Icon className="size-5 text-gray-400" />

            <button
              className="lg:hidden"
              onClick={() => setMobileFiltersOpen(true)}
            >
              <FunnelIcon className="size-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* ================= CONTENT ================= */}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 pt-6">

          {/* DESKTOP FILTER */}
          <div className="hidden lg:block">

            {filters.map((section) => (
              <Disclosure key={section.id} defaultOpen>

                <DisclosureButton className="flex justify-between w-full py-4 border-b">
                  {section.name}
                  <PlusIcon className="size-5 text-gray-400" />
                </DisclosureButton>

                <DisclosurePanel>
                  {section.options.map((option) => (
                    <label key={option.value} className="flex gap-2 py-1 text-sm">

                      <input
                        type="checkbox"
                        checked={isChecked(option.value, section.id)}
                        onChange={() =>
                          handleFilter(option.value, section.id)
                        }
                      />

                      {option.label}
                    </label>
                  ))}
                </DisclosurePanel>

              </Disclosure>
            ))}

          </div>

          {/* PRODUCT GRID */}
          <div className="lg:col-span-4">
            <div className="flex flex-wrap justify-center">
              {paginatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}

            </div>
          </div>
          {/* PAGINATION */}
          <div className="col-span-full flex justify-center mt-12 mb-12">
            <Pagination
              count={totalPages}
              page={page}
              color="secondary"
              onChange={handlePaginationchange}
            />
          </div>

        </div>

      </main>
    </div>
  );
}