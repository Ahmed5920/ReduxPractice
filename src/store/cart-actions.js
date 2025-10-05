import { toggleCartActions } from "./toggleCart";
import { cartActions } from "./cart";

export const fetchCartDate = () => {
  return async (dispatch) => {
    const fetchData = async () => {
      const response = await fetch(
        "https://tasks-c87aa-default-rtdb.firebaseio.com/cart.json"
      );

      if (!response.ok) {
        throw new Error("couldn't fetch cart Data");
      }

      const data = await response.json();
      return data;
    };
    try {
      const cartData = await fetchData();
      dispatch(cartActions.replaceCart({
        items:cartData.items || [],
        totalquantity:cartData.totalquantity || 0
      }));
    } catch (error) {
      dispatch(
        toggleCartActions.showNotification({
          status: "error",
          title: "Error!",
          message: "Fetching cart Data failed!",
        })
      );
    }
  };
};

export const sendCartData = (cart) => {
  return async (dispatch) => {
    dispatch(
      toggleCartActions.showNotification({
        status: "pending",
        title: "Sending...",
        message: "Sending cart Data!",
      })
    );
    const sendRequest = async () => {
      const response = await fetch(
        "https://tasks-c87aa-default-rtdb.firebaseio.com/cart.json",
        {
          method: "PUT",
          body: JSON.stringify({
            items: cart.items,
            totalquantity: cart.totalquantity,
          }),
        }
      );
      if (!response.ok) {
        throw new Error("Sending cart data failed.");
      }
    };

    try {
      await sendRequest();
      dispatch(
        toggleCartActions.showNotification({
          status: "success",
          title: "success!",
          message: "Sending cart Data successfuly!",
        })
      );
    } catch (error) {
      dispatch(
        toggleCartActions.showNotification({
          status: "error",
          title: "Error!",
          message: "Sending cart Data failed!",
        })
      );
    }
  };
};
