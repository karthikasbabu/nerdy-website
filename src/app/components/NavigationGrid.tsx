import NavigationSection from "./NavigationSection";
import '../../styles/global.css';

const NavigationGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-3 grid-rows-2 h-screen font-poppins perspective">
      <NavigationSection title="About" bgColor="about-title" />
      <NavigationSection title="Solution" bgColor="solution-title" />
      <NavigationSection title="Case Studies" bgColor="case-studies-title" />
      <NavigationSection title="Join" bgColor="join-title" />
      <NavigationSection title="Contact" bgColor="contact-title" />
      <NavigationSection title="Start with a New Project Plan" bgColor="start-title" isStable>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center", // Centers content vertically
            alignItems: "center", // Centers content horizontally
            height: "100%", // Ensures the form takes full height of the card
            textAlign: "justify", // Justifies the text content
            padding: "185px 71px",
          }}
        >
          <p
            style={{
              fontSize: "16px",
              fontStyle: "normal",
              fontWeight: "500",
              lineHeight: "1.5",
              color: "#000",
              paddingRight: "107px",
            }}
          >
            Start with a New Project Plan
          </p>

          <h3
            style={{
              fontSize: "32px",
              fontStyle: "normal",
              fontWeight: "500",
              lineHeight: "1.5",
              marginBottom: "15px", // Adds space below the header
              
            }}
          >
            Let’s build your Ideas
          </h3>

          <form
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center", // Centers the form content
              alignItems: "center", // Aligns items horizontally
              gap: "12px", // Adds space between the input and button
            }}
          >
          <div
  style={{
    position: "relative", // Container to position elements relative to it
    width: "300px", // Ensure the container matches the input width
    left: "-16px",
  }}
>
  <input
    type="email"
    placeholder="enter your email"
    style={{
      padding: "5px", // Adjusted padding for minimal space
      fontSize: "15px",
      border: "none", // Removes the border
      outline: "none", // Removes outline
      width: "100%", // Input takes full container width
      borderBottom: "2px solid #000", // Adds a single line at the bottom
      textAlign: "left", // Aligns text to the left
      paddingLeft: "0px",
    }}
  />
  <button
    type="submit"
    style={{
      position: "absolute", // Allows precise positioning
      top: "0", // Aligns with the input field vertically
      right: "0", // Aligns to the right of the container
      padding: "10px 16px",
      fontSize: "15px",
      backgroundColor: "#FFF",
      color: "#000;",
      borderRadius: "12px",
      cursor: "pointer",
      fontWeight: "500",
      textAlign: "center",
      width: "97px",
      height: "auto",
    }}
  >
    Submit
  </button>
</div>

          </form>
        </div>
      </NavigationSection>
    </div>
  );
};

export default NavigationGrid;
