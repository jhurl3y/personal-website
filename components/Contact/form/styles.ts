const styles = {
  container: { padding: "0 !important", margin: 0 },
  textField: { paddingRight: "10px" },
  input: {
    borderRadius: "6px 6px 0 0",
    color: "var(--ink)",
    backgroundColor: "var(--paper) !important",
    "&::after": { borderColor: "var(--orange)" },
  },
  submit: { marginTop: "18px" },
  button: {
    background: "var(--ink)",
    color: "var(--paper)",
    borderRadius: "40px",
    padding: "12px 30px",
    boxShadow: "none",
    fontSize: "16px",
    fontWeight: 600,
    textTransform: "none",
    "&:hover": { background: "#ad4017", color: "#fff", boxShadow: "none" },
  },
};
export default styles;
