export default function VerseSection({ title, verses }) {
    return (
        <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4 text-blue-700">
                {title}
            </h2>
            <ul className="space-y-2 pl-4 list-disc text-gray-800">
                {verses.map((verse, index) => (
                    <li key={index}>
                        <strong>{verse.surah}</strong>: {verse.ayah}
                    </li>
                ))}
            </ul>
        </section>
    );
}
