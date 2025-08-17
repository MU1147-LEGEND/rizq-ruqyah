import Head from "next/head";
import verses from "../data/rizq-verses.json";
import QuranVerse from "../components/QuranVerse";

export default function RizqRuqyah() {
    return (
        <>
            <Head>
                <title>Daily Rizq Ruqyah Recitation Guide</title>
                <meta
                    name="description"
                    content="Recite powerful Quranic verses daily to remove financial blockages and invite abundance. Structured Ruqyah guide for Rizq."
                />
                <meta
                    name="keywords"
                    content="Ruqyah, Rizq, Quranic verses, Islamic finance, wealth healing, spiritual remedy, nextjs, ruqyah routine"
                />
            </Head>

            <main className="max-w-4xl mx-auto px-6 py-10 font-serif">
                <h1 className="text-3xl font-bold mb-6 text-center">
                    🕌 Daily Rizq Ruqyah Recitation
                </h1>
                <p className="mb-8 text-lg text-center">
                    Recite after Fajr or before sleep with intention and focus.
                </p>

                {/* Verses */}

                {verses.map((verse, index) => (
                    <QuranVerse
                        key={index}
                        surah={verse.surah}
                        ayah={verse.ayah}
                        arabic={verse.arabic}
                        translation={verse.translation}
                    />
                ))}
                
            </main>
        </>
    );
}
