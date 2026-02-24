export default function QuestionCard({
    question,
    selectedAnswer,
    onAnswer,
    onNext,
    onSubmit,
    isLast
}) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-xl">

                <h3 className="text-lg font-semibold mb-4">
                    {question.questionText}
                </h3>

                <div className="space-y-3">
                    {["optionA", "optionB", "optionC", "optionD"].map(opt => (
                        <button
                            key={opt}
                            onClick={() => onAnswer(question.id, question[opt])}
                            className={`w-full p-3 border rounded-lg text-left transition-all duration-200 transform
        ${selectedAnswer === question[opt]
                                    ? "bg-indigo-600 text-white border-indigo-600 scale-[1.02]"
                                    : "bg-gray-50 border-gray-300 hover:bg-indigo-100 hover:border-indigo-400 hover:scale-[1.02]"
                                }`}
                        >
                            {question[opt]}
                        </button>
                    ))}
                </div>

                <div className="mt-6 text-right">
                    {isLast ? (
                        <button
                            onClick={onSubmit}
                            className="bg-green-600 text-white px-4 py-2 rounded"
                        >
                            Submit
                        </button>
                    ) : (
                        <button
                            onClick={onNext}
                            className="bg-indigo-600 text-white px-4 py-2 rounded"
                        >
                            Next
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}