
import {
  createContext,
  useContext,
  useEffect,
  useReducer,
} from "react";

const CheckoutContext = createContext(null);

const initialState = {
  addresses: [
    {
      id: 1,
      fullName: "Ekansh Mishra",
      phone: "9876543210",
      pincode: "201001",
      city: "Ghaziabad",
      state: "Uttar Pradesh",
      house: "House No. 24",
      street: "Indirapuram",
      landmark: "Near City Centre",
      type: "Home",
    },
  ],
  selectedAddressId: 1,
};

function getInitialState() {
  try {
    const saved = localStorage.getItem("solespace-checkout");

    if (!saved) return initialState;

    const parsed = JSON.parse(saved);

    if (
      !Array.isArray(parsed.addresses) ||
      !parsed.addresses.every((address) =>
        address &&
        Number.isInteger(address.id) &&
        typeof address.fullName === "string" &&
        typeof address.phone === "string"
      )
    ) {
      return initialState;
    }

    return {
      addresses: parsed.addresses,
      selectedAddressId: parsed.addresses.some(
        (address) => address.id === parsed.selectedAddressId
      )
        ? parsed.selectedAddressId
        : parsed.addresses[0]?.id ?? null,
    };
  } catch (error) {
    console.error("Failed to load checkout data:", error);
    return initialState;
  }
}

function checkoutReducer(state, action) {
  switch (action.type) {
    case "ADD_ADDRESS": {
      const newAddress = {
        ...action.payload,
        id: Date.now(),
      };

      return {
        ...state,
        addresses: [...state.addresses, newAddress],
        selectedAddressId: newAddress.id,
      };
    }

    case "SELECT_ADDRESS":
      return {
        ...state,
        selectedAddressId: action.payload,
      };

    case "UPDATE_ADDRESS":
      return {
        ...state,
        addresses: state.addresses.map((address) =>
          address.id === action.payload.id
            ? action.payload
            : address
        ),
      };

    case "DELETE_ADDRESS": {
      const addresses = state.addresses.filter(
        (address) => address.id !== action.payload
      );

      return {
        addresses,
        selectedAddressId:
          state.selectedAddressId === action.payload
            ? addresses[0]?.id ?? null
            : state.selectedAddressId,
      };
    }

    default:
      return state;
  }
}

export function CheckoutProvider({ children }) {
  const [state, dispatch] = useReducer(
    checkoutReducer,
    undefined,
    getInitialState
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        "solespace-checkout",
        JSON.stringify(state)
      );
    } catch (error) {
      console.error("Failed to save checkout data:", error);
    }
  }, [state]);

  const addAddress = (address) => {
    dispatch({
      type: "ADD_ADDRESS",
      payload: address,
    });
  };

  const selectAddress = (id) => {
    dispatch({
      type: "SELECT_ADDRESS",
      payload: id,
    });
  };

  const updateAddress = (address) => {
    dispatch({
      type: "UPDATE_ADDRESS",
      payload: address,
    });
  };

  const deleteAddress = (id) => {
    dispatch({
      type: "DELETE_ADDRESS",
      payload: id,
    });
  };

  const selectedAddress =
    state.addresses.find(
      (address) => address.id === state.selectedAddressId
    ) ?? null;

  return (
    <CheckoutContext.Provider
      value={{
        addresses: state.addresses,
        selectedAddress,
        selectedAddressId: state.selectedAddressId,
        addAddress,
        selectAddress,
        updateAddress,
        deleteAddress,
      }}
    >
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const context = useContext(CheckoutContext);

  if (!context) {
    throw new Error(
      "useCheckout must be used inside CheckoutProvider"
    );
  }

  return context;
}
