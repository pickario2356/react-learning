import React from "react";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const App = () => {
  // useGSAP(() => {gsap.to(".box", {x: 500,duration: 1,delay: 0.5,});});

  // const gsapRef = useRef();
  // useGSAP(() => {gsap.to(gsapRef.current, { x: 500, duration: 2, rotate: 720, repeat: -1 });});

  return (
    <main>
      {/* <div ref={gsapRef} className="box"></div> */}
      <div className="container">
        <div className="circle"></div>
        <div className="box"></div>
      </div>
      <div className="kuch">
        <div className="circle"></div>
        <div className="box"></div>
      </div>
    </main>
  );
};

export default App;
