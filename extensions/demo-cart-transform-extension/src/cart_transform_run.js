// @ts-check

/*
A straightforward example of a function that applies a discount to cart items with quantity greater than 5.

The function reads the cart and checks each line item's quantity. For any item with quantity
greater than 5, it generates an update operation that reduces the price by $50.00 per unit.
*/

/**
 * @typedef {import("../generated/api").Input} Input
 * @typedef {import("../generated/api").CartTransformRunResult} CartTransformRunResult
 * @typedef {import("../generated/api").Operation} Operation
 */

/**
 * @type {CartTransformRunResult}
 */
const NO_CHANGES = {
  operations: [],
};

/**
 * @param {Input} input
 * @returns {CartTransformRunResult}
 */
export function cartTransformRun(input) {
  const operations = input.cart.lines.reduce(
    /** @param {Operation[]} acc */
    (acc, cartLine) => {
      const updateOperation = optionallyBuildUpdateOperation(cartLine);

      if (updateOperation) {
        return [...acc, { lineUpdate: updateOperation }];
      }

      return acc;
    },
    []
  );

  return operations.length > 0 ? { operations } : NO_CHANGES;
}

/**
 * @param {Input['cart']['lines'][number]} cartLine
 */
function optionallyBuildUpdateOperation(
  { id: cartLineId, quantity, cost }
) {
  if (quantity > 5) {
    return {
      cartLineId,
      title: "Dan Discount",
      price: {
        adjustment: {
          fixedPricePerUnit: {
            amount: cost.amountPerQuantity.amount * 0.5,
          },
        },
      },
    };
  }

  return null;
}