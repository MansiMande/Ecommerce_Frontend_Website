import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";

const AddressCard = () => {

  const { order } = useSelector(state => state.order);
  const { user } = useSelector(state => state.auth); // ✅ get logged-in user

  const [savedAddress, setSavedAddress] = useState(null);

  useEffect(() => {
  if (user?.id) {
    const data = JSON.parse(localStorage.getItem(`address_${user.id}`) || "null");
    setSavedAddress(data);
  } else {
    // ✅ IMPORTANT: clear old user data
    setSavedAddress(null);
  }
}, [user]);

  const address =
  user?.id && order?.shippingAddress && Object.keys(order.shippingAddress).length > 0
    ? order.shippingAddress
    : savedAddress;

  if (!address) return <p>No Address Found</p>;

  return (
    <div>
      <h2>{address.firstName} {address.lastName}</h2>

      <p>
        {address.streetAddress}, {address.city}, {address.zipCode}
      </p>

      <h3>Phone Number</h3>
      <p>{address.mobile}</p>
    </div>
  );
};

export default AddressCard;