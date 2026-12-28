import React, { useState } from "react";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const App = () => {
  // useGSAP(() => {gsap.to(".box", {x: -500, rotate: -720,duration: 1,delay: 0.5,});});// const gsapRef = useRef();// useGSAP(() => {gsap.from(".box", { x: -500,duration: 2,rotate: -720,repeat: -1,});},{ scope: ".kuch" },);

  // const [xValue, setXValue] = useState(0), [yValue, setYValue] = useState(0), [degValue, setDegValue] = useState(0); const randomX = gsap.utils.random(-500, 500, 100, true), randomY = gsap.utils.random(-150, 150, 100, true), randomDeg = gsap.utils.random(0, 360, 7, true); const imgRef = useRef(null); useGSAP(() => { gsap.to(imgRef.current, { x: xValue, rotate: degValue, y: yValue, duration: 0.5 }); }, { scope: imgRef, dependencies: [xValue, yValue, degValue] });

  const oneRotate = useRef(),
    container = useRef();

  const { contextSafe } = useGSAP({ scope: container });

  const rotateBox = contextSafe(() => {
    gsap.to(oneRotate.current, {
      rotate: 360,
      duration: 1,
    });
  });
  return (
    <main ref={container}>
      {/* <div ref={gsapRef} className="box"></div> */}
      {/* <div className="container"><div className="circle"></div><div ref={gsapRef} className="box"></div><div className="box"></div></div><div className="kuch"><div className="circle"></div><div className="box"></div></div> */}
      {/* <img onClick={() => {// console.log(xValue);setXValue(randomX());setYValue(randomY());setDegValue(randomDeg());}}ref={imgRef}src="../src/assets/mosquito.png"alt=""/> */}

      <button onClick={rotateBox}>One Click</button>
      <div ref={oneRotate} className="box"></div>
    </main>
  );
};

export default App;
// const random = gsap.utils.random(-200, 300, 10, true);ture sai ye fnx bnn gyaa// console.log(random());// or//   const random = gsap.utils.random(-200, 300, 10, true);// console.log(random());
