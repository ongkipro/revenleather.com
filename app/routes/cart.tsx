import type {ActionFunctionArgs, LoaderFunctionArgs} from 'react-router';
import {redirect} from 'react-router';

export async function loader({context}: LoaderFunctionArgs) {
  const {cart} = context;
  return Response.json(await cart.get());
}

export async function action({request, context}: ActionFunctionArgs) {
  const {cart} = context;
  const formData = await request.formData();
  const actionType = formData.get('action');

  let result;

  switch (actionType) {
    case 'LinesAdd': {
      const linesJson = formData.get('lines') as string;
      const lines = linesJson ? JSON.parse(linesJson) : [];
      result = await cart.addLines(lines);
      break;
    }
    case 'LinesUpdate': {
      const linesJson = formData.get('lines') as string;
      const lines = linesJson ? JSON.parse(linesJson) : [];
      result = await cart.updateLines(lines);
      break;
    }
    case 'LinesRemove': {
      const lineIdsJson = formData.get('lineIds') as string;
      const lineIds = lineIdsJson ? JSON.parse(lineIdsJson) : [];
      result = await cart.removeLines(lineIds);
      break;
    }
    case 'UpdateNote': {
      const note = (formData.get('note') as string) || '';
      result = await cart.updateNote(note);
      break;
    }
    case 'UpdateDiscount': {
      const discountCodesJson = formData.get('discountCodes') as string;
      const discountCodes = discountCodesJson ? JSON.parse(discountCodesJson) : [];
      result = await cart.updateDiscountCodes(discountCodes);
      break;
    }
    default:
      return Response.json({error: 'Invalid action type'}, {status: 400});
  }

  const headers = cart.setCartId(result.cart.id);

  return Response.json(
    {
      cart: result.cart,
      userErrors: result.userErrors,
    },
    {status: 200, headers},
  );
}
