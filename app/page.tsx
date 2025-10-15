import { redirect } from "next/navigation"

export default function Home() {
  return <h1>Bienvenido a DocAgil</h1>;
  redirect("/dashboard")
}
