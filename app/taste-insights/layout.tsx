import Link from "next/link"

export default function InsightsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <div className="flex w-full max-w-5xl flex-col">{children}</div>
}
