import "@testing-library/jest-dom";
jest.mock("next/image", () => ({
  __esModule: true,
  default: (props) => {
    return <img {...props} />;
  },
}));

jest.mock("framer-motion", () => ({
  motion: {
    div: ({ children }) => <div>{children}</div>,
    p: ({ children }) => <p>{children}</p>,
    span: ({ children }) => <span>{children}</span>,
  },
}));