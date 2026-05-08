import prisma from "@/lib/db";

export default async function Page() {
    const voices=await prisma.voice.findMany();
    return (
        <div className="p-8">
           <h1 className="text-2xl font-bold mb-4">
                Voices: {voices.length}
           </h1>
           <ul className="space-y-2">
                {voices.map((voice)=>(
                    <li key={voice.id} className="p-4 border rounded">
                        <h2 className="text-xl font-semibold">{voice.name}-{voice.variant}</h2>
                    </li>
                ))}
           </ul>
        </div>
    );
}