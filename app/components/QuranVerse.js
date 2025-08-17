export default function QuranVerse({ surah, ayah, arabic, translation }) {
    return (
        <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
            <h3 className="text-lg font-semibold text-green-700 mb-2">
                {surah} — Ayah {ayah}
            </h3>
            <p className="text-right text-2xl font-arabic leading-relaxed text-gray-900 mb-2">
                {arabic}
            </p>
            {translation && (
                <p className="text-sm text-gray-700 italic">{translation}</p>
            )}
        </div>
    );
}
