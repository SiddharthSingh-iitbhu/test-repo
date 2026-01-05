import "./App.css";
import { useNavigate } from "react-router-dom";
function App() {

  const navigate = useNavigate();

  function handleStart() {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    navigate("/game");
  }

  return (
    <>
      <div className="bg-[#FFE0C2]  w-screen min-h-screen pt-[20px]">
        <img className="w-[300px] mx-auto " src="Screenshot 2026-01-01 184220.png" alt="flagit!!!" />
        <div className="flex my-[3rem] justify-center">
          <div>
            <div className=" w-0 h-0  mx-auto
        border-r-[50px] border-r-[#E1F1EF]
        border-l-[0px] border-l-transparent
        border-b-[55px] border-b-transparent 
        border-t-[0px] border-t-transparent
        " />
            <div className=" w-0 h-0 mx-auto cursor-pointer
        border-t-[55px] border-t-transparent
        border-r-[50px] border-r-[#E1F1EF]
        border-l-[0px] border-l-transparent
        border-b-[0px] border-b-transparent
        " />
          </div>
          <div className="h-[108px] w-[180px] bg-[#E1F1EF] flex justify-center items-center font-bold text-3xl cursor-pointer" onClick={handleStart}>Start</div>
          <div className=" w-0 h-0 
        border-t-[55px] border-t-transparent
        border-r-[0px] border-r-[#E1F1EF]
        border-l-[50px] border-l-[#E1F1EF]
        border-b-[55px] border-b-transparent
        " />
        </div>
        {/* <img src="https://flagsapi.com/AH/flat/64.png"></img> */}
        <FlagGrid />
      </div>

    </>
  )
}
const countryCodes = [
  { code: "AF", name: "Afghanistan" },
  { code: "AL", name: "Albania" },
  { code: "DZ", name: "Algeria" },
  { code: "AD", name: "Andorra" },
  { code: "AO", name: "Angola" },
  { code: "AR", name: "Argentina" },
  { code: "AM", name: "Armenia" },
  { code: "AU", name: "Australia" },
  { code: "AT", name: "Austria" },
  { code: "AZ", name: "Azerbaijan" },

  { code: "BS", name: "Bahamas" },
  { code: "BH", name: "Bahrain" },
  { code: "BD", name: "Bangladesh" },
  { code: "BY", name: "Belarus" },
  { code: "BE", name: "Belgium" },
  { code: "BZ", name: "Belize" },
  { code: "BJ", name: "Benin" },
  { code: "BT", name: "Bhutan" },
  { code: "BO", name: "Bolivia" },
  { code: "BA", name: "Bosnia and Herzegovina" },
  { code: "BW", name: "Botswana" },
  { code: "BR", name: "Brazil" },
  { code: "BN", name: "Brunei" },
  { code: "BG", name: "Bulgaria" },
  { code: "BF", name: "Burkina Faso" },
  { code: "BI", name: "Burundi" },

  { code: "KH", name: "Cambodia" },
  { code: "CM", name: "Cameroon" },
  { code: "CA", name: "Canada" },
  { code: "CF", name: "Central African Republic" },
  { code: "TD", name: "Chad" },
  { code: "CL", name: "Chile" },
  { code: "CN", name: "China" },
  { code: "CO", name: "Colombia" },
  { code: "KM", name: "Comoros" },
  { code: "CG", name: "Congo" },
  { code: "CR", name: "Costa Rica" },
  { code: "HR", name: "Croatia" },
  { code: "CU", name: "Cuba" },
  { code: "CY", name: "Cyprus" },
  { code: "CZ", name: "Czech Republic" },

  { code: "DK", name: "Denmark" },
  { code: "DJ", name: "Djibouti" },
  { code: "DO", name: "Dominican Republic" },

  { code: "EC", name: "Ecuador" },
  { code: "EG", name: "Egypt" },
  { code: "SV", name: "El Salvador" },
  { code: "EE", name: "Estonia" },
  { code: "ET", name: "Ethiopia" },

  { code: "FJ", name: "Fiji" },
  { code: "FI", name: "Finland" },
  { code: "FR", name: "France" },

  { code: "GA", name: "Gabon" },
  { code: "GM", name: "Gambia" },
  { code: "GE", name: "Georgia" },
  { code: "DE", name: "Germany" },
  { code: "GH", name: "Ghana" },
  { code: "GR", name: "Greece" },
  { code: "GT", name: "Guatemala" },

  { code: "HT", name: "Haiti" },
  { code: "HN", name: "Honduras" },
  { code: "HU", name: "Hungary" },

  { code: "IS", name: "Iceland" },
  { code: "IN", name: "India" },
  { code: "ID", name: "Indonesia" },
  { code: "IR", name: "Iran" },
  { code: "IQ", name: "Iraq" },
  { code: "IE", name: "Ireland" },
  { code: "IL", name: "Israel" },
  { code: "IT", name: "Italy" },

  { code: "JM", name: "Jamaica" },
  { code: "JP", name: "Japan" },
  { code: "JO", name: "Jordan" },

  { code: "KZ", name: "Kazakhstan" },
  { code: "KE", name: "Kenya" },
  { code: "KW", name: "Kuwait" },
  { code: "KG", name: "Kyrgyzstan" },

  { code: "LA", name: "Laos" },
  { code: "LV", name: "Latvia" },
  { code: "LB", name: "Lebanon" },
  { code: "LY", name: "Libya" },
  { code: "LT", name: "Lithuania" },
  { code: "LU", name: "Luxembourg" },

  { code: "MG", name: "Madagascar" },
  { code: "MY", name: "Malaysia" },
  { code: "MV", name: "Maldives" },
  { code: "ML", name: "Mali" },
  { code: "MT", name: "Malta" },
  { code: "MX", name: "Mexico" },
  { code: "MN", name: "Mongolia" },
  { code: "MA", name: "Morocco" },
  { code: "MM", name: "Myanmar" },

  { code: "NA", name: "Namibia" },
  { code: "NP", name: "Nepal" },
  { code: "NL", name: "Netherlands" },
  { code: "NZ", name: "New Zealand" },
  { code: "NI", name: "Nicaragua" },
  { code: "NG", name: "Nigeria" },
  { code: "KP", name: "North Korea" },
  { code: "NO", name: "Norway" },

  { code: "OM", name: "Oman" },

  { code: "PK", name: "Pakistan" },
  { code: "PA", name: "Panama" },
  { code: "PE", name: "Peru" },
  { code: "PH", name: "Philippines" },
  { code: "PL", name: "Poland" },
  { code: "PT", name: "Portugal" },

  { code: "QA", name: "Qatar" },

  { code: "RO", name: "Romania" },
  { code: "RU", name: "Russia" },

  { code: "SA", name: "Saudi Arabia" },
  { code: "SG", name: "Singapore" },
  { code: "SK", name: "Slovakia" },
  { code: "SI", name: "Slovenia" },
  { code: "ZA", name: "South Africa" },
  { code: "KR", name: "South Korea" },
  { code: "ES", name: "Spain" },
  { code: "LK", name: "Sri Lanka" },
  { code: "SE", name: "Sweden" },
  { code: "CH", name: "Switzerland" },

  { code: "TW", name: "Taiwan" },
  { code: "TH", name: "Thailand" },
  { code: "TR", name: "Turkey" },

  { code: "UA", name: "Ukraine" },
  { code: "AE", name: "United Arab Emirates" },
  { code: "GB", name: "United Kingdom" },
  { code: "US", name: "United States" },
  { code: "UY", name: "Uruguay" },

  { code: "VE", name: "Venezuela" },
  { code: "VN", name: "Vietnam" },

  { code: "YE", name: "Yemen" },
  { code: "ZM", name: "Zambia" },
  { code: "ZW", name: "Zimbabwe" }
];


function FlagGrid() {
  return (
    <div className="min-h-screen bg-[#FFE0C2] p-6">
      <h1 className="text-center text-xl font-semibold mb-6">
        Country Flags
      </h1>

      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-4">
        {countryCodes.map((country, index) => (
          <div
            key={index}
            className="flex flex-col items-center"
          >
            <img
              src={`https://flagsapi.com/${country.code}/flat/64.png`}
              alt={`${country.code} flag`}
              className="w-16 h-16"
              loading="lazy"
            />
            <span className="text-sm mt-1">{country.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

{/* <img className="w-[300px] mx-auto " src="Screenshot 2026-01-01 184220.png" alt="flagit!!!" />
                <div className="flex my-[3rem] justify-center">
                    <div>
                        <div className=" w-0 h-0  mx-auto
        border-r-[50px] border-r-[#E1F1EF]
        border-l-[0px] border-l-transparent
        border-b-[55px] border-b-transparent 
        border-t-[0px] border-t-transparent
        " />
                        <div className=" w-0 h-0 mx-auto cursor-pointer
        border-t-[55px] border-t-transparent
        border-r-[50px] border-r-[#E1F1EF]
        border-l-[0px] border-l-transparent
        border-b-[0px] border-b-transparent
        " />
                    </div>
                    <div className="h-[108px] w-[180px] bg-[#E1F1EF] flex justify-center items-center font-bold text-3xl cursor-pointer">Start</div>
                    <div className=" w-0 h-0 
        border-t-[55px] border-t-transparent
        border-r-[0px] border-r-[#E1F1EF]
        border-l-[50px] border-l-[#E1F1EF]
        border-b-[55px] border-b-transparent
        " />
                </div>
                <img src="https://flagsapi.com/AH/flat/64.png"></img>
                <FlagGrid/> */}