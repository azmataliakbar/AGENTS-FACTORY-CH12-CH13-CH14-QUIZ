import LandingPage from "@/components/LandingPage"
import { chapter12 } from "@/data/chapter12"
import { chapter13 } from "@/data/chapter13"
import { chapter14 } from "@/data/chapter14"

export default function Home() {
  return <LandingPage chapters={[chapter12, chapter13, chapter14]} />
}
