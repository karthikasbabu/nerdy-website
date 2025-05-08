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
      <NavigationSection title="Start with a New Project Plan" bgColor="start-title">
      <div
  style={{
    perspective: "none",
    transform: "none",
  }}
>
  <p
    style={{
      fontSize: "16px",
      fontStyle: "normal",
      fontWeight: "500",
      lineHeight: "normal",
      color: "#000",
      textAlign: "center",
    }}
  >
    Start with a New Project Plan
  </p>

  <h3
    style={{
      fontSize: "28px",
      textAlign: "center",
      fontStyle: "normal",
      fontWeight: "500",
      lineHeight: "normal",
    }}
  >
    Let’s build your Ideas
  </h3>
  <form style={{ display: "flex", alignItems: "center", gap: "8px" }}>
    <input
      type="email"
      placeholder="enter your mail"
      style={{
        padding: "4px",
        fontSize: "12px",
        borderRadius: "4px",
        border: "1px solid black",
        width: "150px",
        height: "24px",
        outline: "none",
      }}
    />

    <button
      type="submit"
      style={{
        padding: "4px 8px",
        fontSize: "12px",
        backgroundColor: "#FFF",
        color: "black",
        borderRadius: "10px",
        cursor: "pointer",
        gap: "10px",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      Submit
    </button>
  </form>
</div>

      </NavigationSection>
    </div>
  );
};

export default NavigationGrid;
