import type { Metadata } from "next";
import Deck from "@/components/v3/Deck";

export const metadata: Metadata = {
  title: "v3 Prototype",
};

export default function V3Page() {
  return <Deck />;
}
