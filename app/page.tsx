import Image from "next/image";

export default function Home() {
  return (
  
  

    <div className="container">
      <p className="header-text">
        Connect •  Share •  Inspire • 
      </p>

      <div className="box">

        <h1 className="logo">
          <img src="insta.png" className="logoIcon" /> Instagram
          </h1>
        

        <input className="input" placeholder="Username" />
        <input className="input" type="password" placeholder="Password" />

        <button className="button">Log In</button>

        <p className="forgot">Forgot password?</p>
      </div>

      <div className="signup">
        <p>
          Don’t have an account? <span>Sign up</span>
        </p>
      </div>
    </div>
  );
}

