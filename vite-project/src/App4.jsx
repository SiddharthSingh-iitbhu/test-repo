import { useRef, useState } from "react";
export default function App4() {
    return <>
         <FlagGrid src={"https://flagcdn.com/w640/us.png"}/>;
    </>

}

export function FlagGrid({ src }) {
  const [dims, setDims] = useState(null);
  const WIDTH = 300;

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
