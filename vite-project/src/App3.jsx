import { useEffect, useRef, useState } from "react";
import { useContext, createContext, } from "react";
import { useNavigate } from "react-router-dom";
const CountContext = createContext();

function CountContextProvider({ children }) {
    const [count, setCount] = useState(0);
    const guess = useRef();
    const [guesses, setGuesses] = useState([]);
    const [dims, setDims] = useState(null);
    const [one, setOne] = useState(0);
    const [two, setTwo] = useState(0);
    const [three, setThree] = useState(0);
    const [four, setFour] = useState(0);

    return <CountContext.Provider value={{ count, setCount, guess, guesses, setGuesses, dims, setDims, one, setOne, setTwo, two, setThree, three, four, setFour }}>
        {children}
    </CountContext.Provider>
}

function Parent() {
    return (
        <CountContextProvider>
            <App5 />
        </CountContextProvider>
    );
}

function App3() {
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/");
        }
    }, []);

    return <>
        <div>
            <Parent />
        </div>
    </>
}
function App5() {
    const { count, setCount, guess, guesses, setGuesses, setOne, setThree, setTwo, setFour, one, two, three, four } = useContext(CountContext);
    function check() {
        if (guess.current.value === countries[x].name) {
            console.log("right");
            setGuesses(["Correct"])
        }
        else {
            setGuesses([...guesses, guess.current.value]);
            guess.current.value = "";
            guess.current.focus();
            if (!one) {
                setOne(1);
            }
            else if (!two) {
                setTwo(1);
            }
            else if (!three) {
                setThree(1);
            }
            else {
                setFour(1);
            }
        }
    }
    return <>
        <div className="bg-[#FFE0C2] w-screen min-h-screen pt-[20px]">
            <img className="w-[300px] mx-auto " src="Screenshot 2026-01-01 184220.png" alt="flagit!!!" />
            <p className="font-extralight italic text-3xl mx-[30px]">Guess the Flag :-</p>
            <div className="flex">
                <Flag />
            </div>
            <div className="mx-[15vw]">
                <input className="rounded-[7px] text-[18px] bg-[#FFE0C2] border-[#bb9269] border-[2.5px] p-[5px] mr-[10px]" ref={guess} type="text" />
                <button className=" rounded-[7px] text-[18px] p-[5px] border-[2px] bg-[#ffc285] border-[#ef851b]" onClick={check}>Check</button>
            </div>

            <div className="rounded-[5px] font-semibold italic mx-[10vw] p-[20px] w-[240px] my-[3rem] bg-[#f5d7b7]">

                {guesses.map((g, i) => (
                    <div className="p-[3px]" key={i}>{g}</div>
                ))}
            </div>

        </div>
    </>
}
const countries = [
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
const x = Math.floor(Math.random() * 132);
const y = countries[x].code;
const src = `https://flagcdn.com/w320/${y.toLowerCase()}.png`;
function Flag() {
    console.log(countries[x].name);

    return <>
        <div className="mx-auto my-[2rem]">
            <FlagGrid src={src} />
            {/* <img className="w-[300px]" src={src} alt="" /> */}
        </div>

    </>
}

function FlagGrid({ src }) {
    const WIDTH = 300;
    const { one, setOne, two, setTwo, three, setThree, four, setFour, dims, setDims } = useContext(CountContext);

    return (
        <>
            {/* Hidden image just to read natural dimensions */}
            <img
                src={src}
                className="hidden"
                onLoad={(e) => {
                    const { naturalWidth, naturalHeight } = e.target;
                    setDims({
                        width: WIDTH,
                        height: (WIDTH * naturalHeight) / naturalWidth,
                    });
                }}
            />

            {dims && (
                <div
                    className="grid grid-cols-2"
                    style={{
                        width: dims.width,
                        height: dims.height,
                    }}
                >
                    {/* Top Left */}
                    <div
                        className="overflow-hidden"
                        style={{
                            width: dims.width / 2,
                            height: dims.height / 2,
                            opacity: one,
                        }}
                    >
                        <img
                            src={src}
                            className="w-full h-full object-cover scale-[2] origin-top-left"
                        />
                    </div>

                    {/* Top Right */}
                    <div
                        className="overflow-hidden"
                        style={{
                            width: dims.width / 2,
                            height: dims.height / 2,
                            opacity: two,
                        }}
                    >
                        <img
                            src={src}
                            className="w-full h-full object-cover scale-[2] origin-top-right"
                        />
                    </div>

                    {/* Bottom Left */}
                    <div
                        className="overflow-hidden"
                        style={{
                            width: dims.width / 2,
                            height: dims.height / 2,
                            opacity: three,
                        }}
                    >
                        <img
                            src={src}
                            className="w-full h-full object-cover scale-[2] origin-bottom-left"
                        />
                    </div>

                    {/* Bottom Right */}
                    <div
                        className="overflow-hidden"
                        style={{
                            width: dims.width / 2,
                            height: dims.height / 2,
                            opacity: four,
                        }}
                    >
                        <img
                            src={src}
                            className="w-full h-full object-cover scale-[2] origin-bottom-right"
                        />
                    </div>
                </div>
            )}
        </>
    );
}
export default App3;