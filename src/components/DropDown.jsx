import React from "react";
import { FaRegStar } from "react-icons/fa";

function CurrencyDropdown({
  currencies,
  currency,
  setCurrency,
  favourites,
  handleFavorites,
  title = "",
}) {
  
  return (
    <>
      <div>
        <label htmlFor={title} className="block text-sm text-gray-700">
          {title}
        </label>

        <div className="mt-1 relative">
          <select
            value={currency}
            onChange={(e)=>setCurrency(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md  bg-amber-50 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
            {/* render favorites */}
            <hr />

            {currencies.map((currency) => {
              return <option key={currency.iso_code} value={currency.iso_code}>
                {currency.iso_code}
              </option>;
            })}
          </select>

          <button
            onClick={() => handleFavorites(currency)}
            className="absolute inset-y-0 right-0 pr-5 flex items-center text-sm">
            <FaRegStar />
          </button>
        </div>
      </div>
    </>
  );
}

export default CurrencyDropdown;
