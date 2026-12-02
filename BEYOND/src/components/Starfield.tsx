import { Stars } from "@react-three/drei"

type StarfieldProps = {
  reduced: boolean
}

export default function Starfield({ reduced }: StarfieldProps) {
  return (
    <Stars
      radius={100}
      depth={50}
      count={2500}
      factor={4}
      saturation={0}
      fade
      speed={reduced ? 0 : 1}
    />
  )
}