import { useEffect } from "react";
import { useRouter } from "next/router";

// pages/denied.js
export default function Denied() {
  return (
    <div className="denied">
      <h1>Sorry 😔</h1>
      <p>
        We have strong policies for our terms and conditions and we cannot proceed :(
      </p>
      <style jsx>{`
        .denied {
          background: black;
          color: white;
          height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
        }
      `}</style>
    </div>
  );
}