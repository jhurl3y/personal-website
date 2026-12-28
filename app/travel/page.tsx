import Atlas from "./Atlas";
export const metadata = {
  title: "Travel photographs | James Hurley",
  description:
    "Explore James Hurley’s travel photographs and stories on an interactive globe.",
  alternates: { canonical: "/travel" },
  openGraph: {
    title: "Travel photographs | James Hurley",
    url: "/travel",
    images: ["/static/assets/images/first_image.webp"],
  },
};
export default function Travel() {
  return <Atlas />;
}
