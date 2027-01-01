import { permanentRedirect } from "next/navigation";

export default function GeoRedirectPage() {
  permanentRedirect("/");
}
