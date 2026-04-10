import { getCoverLetters } from "@/actions/cover-letter";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import CoverLetterList from "./_components/cover-letter-list";

export default async function CoverLetterPage() {
  const coverLetters = await getCoverLetters();

  return (
    export default function Home() {
  return (
    <main style={{ padding: "20px" }}>
      <h1>AI Career Coach 🚀</h1>
      <p>Your app is working successfully!</p>
    </main>
  );
}

  