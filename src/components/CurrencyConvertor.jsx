import { useEffect, useState } from "react";
import CurrencyDropdown from "./DropDown";
import { HiArrowCircleDown } from "react-icons/hi";
import { HiArrowsRightLeft } from "react-icons/hi2";
import { BsCodeSlash } from "react-icons/bs";

function CurrencyConvertor() {
  const [currencies, setCurrencies] = useState([]);
  const [amount, setAmount] = useState(1);

  const [fromCurrency, setFromCurrency] = useState();
  const [toCurrency, setToCurrency] = useState();
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [converting, setConverting] = useState(false);

  // Currencies ->  https://api.frankfurter.dev/v2/currencies
  const fetchCurrencies = async () => {
    try {
      const response = await fetch("https://api.frankfurter.dev/v2/currencies");
      const data = await response.json();
      const defaultData= Object.keys(data);
      setFromCurrency(defaultData[0].iso_code);
      setToCurrency(defaultData[1].iso_code );

      setCurrencies(data);
    } catch (error) {
      console.log("Error Fetching", error);
    }
  };

  useEffect(() => {
    fetchCurrencies();
  }, []);
  // console.log(currencies);

  // Conversion -> https://api.frankfurter.dev/v2/rates?base=USD&quotes=INR
  const convertCurrency = async () => {
    if (!amount) return;
    setConverting(true);
    try {
      const response = await fetch(
        `https://api.frankfurter.dev/v2/rates?base=${fromCurrency}&quotes=${toCurrency}`,
      );
      const data = await response.json();

      console.log(fromCurrency, toCurrency, data);

      setConvertedAmount(data)
    } catch (error) {
      console.log("Error Fetching", error);
    }
  };

  const handleFavorites = (currency) => {
    // add to fav
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };
console.log(fromCurrency, toCurrency);
  return (
    <div className="max-w-xl mx-auto my-10 p-5 rounded-lg shadow-md bg-white">
      <h2 className="text-2xl text-gray-800 font-semibold mb-4">
        Currency Convertor
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        <CurrencyDropdown
          currencies={currencies}
          title="From"
          currency={fromCurrency}
          setCurrency={setFromCurrency}
          handleFavorites={handleFavorites}
        />

        {/* swap currency button  */}
        <div className="flex justify-center -mb-5 sm:mb-0">
          <button
            onClick={swapCurrencies}
            className="p-2 bg-gray-200 rounded-full cursor-pointer hover:bg-gray-300">
            <HiArrowsRightLeft className="text-xl text-gray-700" />
          </button>
        </div>

        <CurrencyDropdown
          currencies={currencies}
          title="To"
          currency={toCurrency}
          setCurrency={setToCurrency}
          handleFavorites={handleFavorites}
        />
      </div>

      <div className="mt-4">
        <label htmlFor="amount" className="block text-sm text-gray-800">
          Amount:
        </label>
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          type="number"
          className="w-full p-2 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="flex justify-end mt-6 ">
        <button
          onClick={convertCurrency}
          className="px-5 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
          Convert
        </button>
      </div>

      <div className="mt-4 text-lg text-right text-green-600">
        Converted Amount: 69 USD
      </div>
    </div>
  );
}

export default CurrencyConvertor;
