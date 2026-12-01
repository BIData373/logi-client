import { pageTitle } from "#/utils/page-title"
import { createFileRoute } from "@tanstack/react-router"
import { User } from "lucide-react"

const staticData = { label: "האיזור האישי", icon: User }

export const Route = createFileRoute("/_app/profile")({
  staticData,
  component: ProfileLayout,
  head: () => ({
    meta: [{ title: pageTitle(staticData.label) }],
  }),
})

function ProfileLayout() {
  return <div></div>
}
