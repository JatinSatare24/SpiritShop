import Image from "next/image";
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card';
import fetchPotions from "@/lib/github";
import { PotionType } from "@/types/github";
import { Span } from "next/dist/trace";

export default async function Home() {

  const potions = await fetchPotions()

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-transparent 
        bg-clip-text bg-linear-to-r 
        from-magic-light-purple via-magic-purple to-magic-pink">Open Source Spirit Shop</h1>
        <p className="text-lg text-foreground/80">
          Discover magical potions brewed from the power of popular open source
        </p>
      </div>
      {potions.map((potion: PotionType, index: number) => {
        return <Card className="" key={`${potion.full_name}-${index}`}>
          <CardHeader>{potion.name}</CardHeader>
          <CardContent>{potion.description}</CardContent>
          <CardFooter><div className="flex items-center gap-2">{potion.topics.map((topic) => <span key={topic}>{topic}</span>)}</div></CardFooter>
        </Card>
      })}
    </main>
  );
}