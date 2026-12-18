
import {
    createContext,
    useContext,
    useEffect,
    useReducer,
} from "react";

import { validateCoupon } from "../utils/couponCalculator";

const CartContext = createContext(null);

const initialState = {
    items: [],
    appliedCoupon: null,
};

function getInitialState() {
    try {
        const savedCart = localStorage.getItem("solespace-cart");

        if (!savedCart) return initialState;

        const parsedCart = JSON.parse(savedCart);

        if (!Array.isArray(parsedCart.items)) {
            return initialState;
        }

        return {
            items: parsedCart.items,
            appliedCoupon: parsedCart.appliedCoupon ?? null,
        };
    } catch (error) {
        console.error("Failed to load cart:", error);
        return initialState;
    }
}

function cartReducer(state, action) {
    switch (action.type) {
        case "ADD_ITEM": {
            const { product, size } = action.payload;

            const existingItem = state.items.find(
                (item) => item.id === product.id && item.size === size
            );

            if (existingItem) {
                return {
                    ...state,
                    items: state.items.map((item) =>
                        item.id === product.id && item.size === size
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ),
                };
            }

            return {
                ...state,
                items: [
                    ...state.items,
                    {
                        ...product,
                        size,
                        quantity: 1,
                    },
                ],
            };
        }

        case "UPDATE_QUANTITY": {
            const { id, size, quantity } = action.payload;

            if (quantity < 1) {
                return {
                    ...state,
                    items: state.items.filter(
                        (item) => !(item.id === id && item.size === size)
                    ),
                };
            }

            return {
                ...state,
                items: state.items.map((item) =>
                    item.id === id && item.size === size
                        ? { ...item, quantity }
                        : item
                ),
            };
        }

        case "REMOVE_ITEM": {
            const { id, size } = action.payload;

            return {
                ...state,
                items: state.items.filter(
                    (item) => !(item.id === id && item.size === size)
                ),
            };
        }

        case "APPLY_COUPON":
            return {
                ...state,
                appliedCoupon: action.payload,
            };

        case "REMOVE_COUPON":
            return {
                ...state,
                appliedCoupon: null,
            };

        case "CLEAR_CART":
            return initialState;

        default:
            return state;
    }
}

export function CartProvider({ children }) {
    const [state, dispatch] = useReducer(
        cartReducer,
        undefined,
        getInitialState
    );

    const cartCount = state.items.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const cartSubtotal = state.items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const cartMrpTotal = state.items.reduce(
        (total, item) => total + item.mrp * item.quantity,
        0
    );

    // Revalidate applied coupon whenever cart subtotal changes
    useEffect(() => {
        if (!state.appliedCoupon) return;

        const validation = validateCoupon(
            state.appliedCoupon,
            cartSubtotal
        );

        if (!validation.valid) {
            dispatch({ type: "REMOVE_COUPON" });
        }
    }, [state.appliedCoupon, cartSubtotal]);

    // Keep cart synchronized with localStorage
    useEffect(() => {
        try {
            localStorage.setItem(
                "solespace-cart",
                JSON.stringify(state)
            );
        } catch (error) {
            console.error("Failed to save cart:", error);
        }
    }, [state]);

    const addToCart = (product, size) => {
        dispatch({
            type: "ADD_ITEM",
            payload: { product, size },
        });
    };

    const updateQuantity = (id, size, quantity) => {
        dispatch({
            type: "UPDATE_QUANTITY",
            payload: { id, size, quantity },
        });
    };

    const removeFromCart = (id, size) => {
        dispatch({
            type: "REMOVE_ITEM",
            payload: { id, size },
        });
    };

    const clearCart = () => {
        dispatch({ type: "CLEAR_CART" });
    };

    

    const applyCoupon = (coupon) => {
        dispatch({
            type: "APPLY_COUPON",
            payload: coupon,
        });
    };

    const removeCoupon = () => {
        dispatch({
            type: "REMOVE_COUPON",
        });
    };

    return (
        <CartContext.Provider
            value={{
                items: state.items,
                appliedCoupon: state.appliedCoupon,
                cartCount,
                cartSubtotal,
                cartMrpTotal,
                addToCart,
                updateQuantity,
                removeFromCart,
                clearCart,
                applyCoupon,
                removeCoupon,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart must be used inside CartProvider");
    }

    return context;
}
