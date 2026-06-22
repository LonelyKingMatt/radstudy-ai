"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// Comprehensive ARRT-aligned question bank
const QUESTION_BANK = [
  // Radiation Protection
  {
    id: 1,
    category: "Radiation Protection",
    question: "Which of the following is the primary purpose of the lead apron worn by patients during radiographic examinations?",
    options: [
      "To reduce scatter radiation to the image receptor",
      "To protect radiosensitive organs from the primary beam",
      "To improve image contrast",
      "To reduce patient motion"
    ],
    correct: 1,
    explanation: "The lead apron's primary purpose is to protect radiosensitive organs (such as gonads and thyroid) from unnecessary radiation exposure from the primary beam or scatter. This follows the ALARA (As Low As Reasonably Achievable) principle — we always minimize dose to areas not being imaged."
  },
  {
    id: 2,
    category: "Radiation Protection",
    question: "According to the ALARA principle, what is the recommended minimum distance a radiographer should stand from the X-ray tube during a mobile (portable) examination?",
    options: [
      "3 feet",
      "6 feet",
      "10 feet",
      "12 feet"
    ],
    correct: 1,
    explanation: "The recommended minimum distance is 6 feet (approximately 2 meters) from the X-ray tube during mobile radiography. This follows the inverse square law — doubling your distance from the source reduces radiation intensity to one-quarter. At 6 feet, the scattered radiation is significantly reduced compared to standing closer."
  },
  {
    id: 3,
    category: "Radiation Protection",
    question: "What is the annual occupational dose limit for a radiographer's whole body, according to NCRP recommendations?",
    options: [
      "1 mSv (100 mrem)",
      "5 mSv (500 mrem)",
      "50 mSv (5,000 mrem)",
      "500 mSv (50,000 mrem)"
    ],
    correct: 2,
    explanation: "The annual occupational dose limit for the whole body is 50 mSv (5 rem or 5,000 mrem) per NCRP Report No. 116. However, the cumulative lifetime limit is your age × 10 mSv. Remember: 50 mSv is the LIMIT, not the goal — ALARA means keeping doses as far below this limit as possible."
  },
  {
    id: 4,
    category: "Radiation Protection",
    question: "Which type of radiation interaction with matter is primarily responsible for patient dose in diagnostic radiography?",
    options: [
      "Classic/coherent scattering",
      "Photoelectric absorption",
      "Compton scattering",
      "Pair production"
    ],
    correct: 1,
    explanation: "Photoelectric absorption is primarily responsible for patient dose because the X-ray photon is completely absorbed by the patient's tissue. In this interaction, the incoming photon transfers ALL its energy to an inner-shell electron, which is ejected. Compton scattering also contributes dose but the photon continues on (with reduced energy). Photoelectric absorption is also what creates image contrast — higher Z tissues (like bone) absorb more."
  },
  // Image Production
  {
    id: 5,
    category: "Image Production",
    question: "Increasing the kVp by 15% has approximately the same effect on image receptor exposure as:",
    options: [
      "Halving the mAs",
      "Doubling the mAs",
      "Halving the SID",
      "Doubling the grid ratio"
    ],
    correct: 1,
    explanation: "This is the 15% Rule: increasing kVp by 15% approximately doubles the exposure to the image receptor, so it's equivalent to doubling the mAs. Conversely, decreasing kVp by 15% halves the exposure. This rule is useful in clinical practice — if an image is too light, you can either double the mAs OR increase kVp by 15%."
  },
  {
    id: 6,
    category: "Image Production",
    question: "What is the primary controlling factor of radiographic contrast in the image?",
    options: [
      "mAs",
      "kVp",
      "Focal spot size",
      "SID"
    ],
    correct: 1,
    explanation: "kVp is the PRIMARY controlling factor of radiographic contrast. Lower kVp produces higher contrast (more black-and-white) because more photoelectric absorption occurs. Higher kVp produces lower contrast (more gray tones/latitude) because more Compton scattering occurs. Remember: kVp controls QUALITY (contrast), mAs controls QUANTITY (density/brightness)."
  },
  {
    id: 7,
    category: "Image Production",
    question: "If the SID is doubled from 40 inches to 80 inches, what must happen to the mAs to maintain the same image receptor exposure?",
    options: [
      "mAs must be halved",
      "mAs must be doubled",
      "mAs must be tripled",
      "mAs must be quadrupled"
    ],
    correct: 3,
    explanation: "According to the inverse square law (and the density maintenance formula), when you double the SID, the intensity at the image receptor decreases to 1/4 of the original. Therefore, you must QUADRUPLE (4×) the mAs to compensate. The formula is: new mAs = old mAs × (new SID² / old SID²) = old mAs × (80²/40²) = old mAs × 4."
  },
  {
    id: 8,
    category: "Image Production",
    question: "Which of the following will result in the LEAST amount of geometric unsharpness (blur)?",
    options: [
      "Large focal spot, short SID, large OID",
      "Small focal spot, long SID, small OID",
      "Large focal spot, long SID, small OID",
      "Small focal spot, short SID, large OID"
    ],
    correct: 1,
    explanation: "To minimize geometric unsharpness (penumbra/blur), you want: 1) Small focal spot — smaller source = sharper shadow edges, 2) Long SID — more parallel beam = less magnification = sharper, 3) Small OID — object closer to the IR = less magnification = sharper. Think of it like a flashlight shadow: small light + far from wall + object close to wall = sharpest shadow."
  },
  // Equipment
  {
    id: 9,
    category: "Equipment Operation",
    question: "The anode heel effect results in:",
    options: [
      "Increased intensity on the anode side of the X-ray beam",
      "Increased intensity on the cathode side of the X-ray beam",
      "Uniform intensity across the entire X-ray beam",
      "Decreased penetrating ability on the cathode side"
    ],
    correct: 1,
    explanation: "The anode heel effect causes greater X-ray intensity on the CATHODE side of the beam. This happens because X-rays produced deeper in the anode target must travel through more target material to exit on the anode side, so they get absorbed. Clinical application: place the thicker body part toward the cathode side (where intensity is higher). Example: for an AP femur, place the hip toward the cathode end."
  },
  {
    id: 10,
    category: "Equipment Operation",
    question: "What is the primary purpose of a radiographic grid?",
    options: [
      "To reduce patient dose",
      "To absorb scatter radiation before it reaches the image receptor",
      "To increase the kVp required for exposure",
      "To reduce focal spot size"
    ],
    correct: 1,
    explanation: "A grid's primary purpose is to absorb scatter radiation before it reaches the image receptor, thereby improving image contrast. Grids are made of alternating strips of lead (which absorbs scatter) and radiolucent material (which allows the primary beam through). Trade-off: grids improve contrast but require increased mAs (more patient dose) because they also absorb some of the primary beam."
  },
  // Patient Care
  {
    id: 11,
    category: "Patient Care",
    question: "A patient arrives in the radiology department with a suspected cervical spine injury. What is the FIRST radiographic projection that should be performed?",
    options: [
      "AP open mouth (odontoid)",
      "Cross-table lateral (horizontal beam lateral)",
      "AP axial cervical spine",
      "Oblique cervical spine"
    ],
    correct: 1,
    explanation: "The cross-table lateral (horizontal beam lateral) is ALWAYS the first projection for a suspected cervical spine injury. This is because: 1) The patient does NOT need to be moved — the beam is horizontal and the IR is placed beside the neck, 2) It allows visualization of C1-C7 (and the C7-T1 junction), 3) A physician must review this image and clear the spine before any other positions are attempted. Safety first!"
  },
  {
    id: 12,
    category: "Patient Care",
    question: "What is the normal range for adult resting pulse rate?",
    options: [
      "40-60 beats per minute",
      "60-100 beats per minute",
      "100-120 beats per minute",
      "80-140 beats per minute"
    ],
    correct: 1,
    explanation: "The normal adult resting pulse rate is 60-100 beats per minute. This is important for radiographers to know for patient assessment and monitoring. Tachycardia (>100 bpm) or bradycardia (<60 bpm) should be noted and reported. Athletes may normally have lower resting rates (40-60 bpm). Always take a baseline measurement when assessing a patient."
  },
  // Procedures
  {
    id: 13,
    category: "Procedures",
    question: "For an AP projection of the chest, the central ray is directed to:",
    options: [
      "T7 (level of the inferior angle of the scapulae)",
      "The jugular notch",
      "The xiphoid process",
      "The level of the iliac crest"
    ],
    correct: 0,
    explanation: "For an AP chest projection, the CR is directed to the midsagittal plane at the level of T7, which corresponds to the inferior angle of the scapulae. This ensures the entire lung fields, including the apices and costophrenic angles, are included on the image. Note: for PA chest, the CR enters at T7 posteriorly. The lung fields span from just above the clavicles to the costophrenic angles."
  },
  {
    id: 14,
    category: "Procedures",
    question: "Which of the following projections best demonstrates the intercondylar fossa of the knee?",
    options: [
      "AP knee",
      "Lateral knee",
      "PA axial (Camp-Coventry method)",
      "AP weight-bearing knee"
    ],
    correct: 2,
    explanation: "The PA axial projection (Camp-Coventry method) best demonstrates the intercondylar fossa (tunnel view) of the knee. The patient is prone with the knee flexed 40-50°, and the CR is directed caudally (perpendicular to the lower leg) through the popliteal crease. The Holmblad method (patient kneeling) is an alternative. This view is important for detecting loose bodies and osteochondral defects."
  },
  {
    id: 15,
    category: "Radiation Protection",
    question: "The concept of 'time, distance, and shielding' in radiation protection relates to:",
    options: [
      "Reducing image noise",
      "Minimizing occupational radiation exposure",
      "Improving image contrast",
      "Increasing patient throughput"
    ],
    correct: 1,
    explanation: "The cardinal principles of radiation protection — Time, Distance, and Shielding — are used to minimize OCCUPATIONAL exposure: 1) TIME: Minimize your time near the radiation source, 2) DISTANCE: Maximize your distance from the source (inverse square law), 3) SHIELDING: Use lead barriers, aprons, and thyroid shields. These apply primarily to protecting the radiographer and others in the area, not the patient (though similar principles help reduce patient dose too)."
  },
  {
    id: 16,
    category: "Image Production",
    question: "Quantum mottle (noise) in a radiographic image is primarily caused by:",
    options: [
      "Too high kVp",
      "Too few X-ray photons reaching the image receptor",
      "Grid cutoff",
      "Excessive filtration"
    ],
    correct: 1,
    explanation: "Quantum mottle (radiographic noise) is caused by an insufficient number of X-ray photons reaching the image receptor. This is primarily related to LOW mAs (fewer photons produced) or HIGH speed receptor systems. The grainy/mottled appearance is due to the random spatial distribution of the few photons that did reach the receptor. Fix: increase mAs to send more photons. Trade-off: higher mAs = higher patient dose."
  },
  {
    id: 17,
    category: "Procedures",
    question: "For a lateral projection of the lumbar spine, the CR is directed to:",
    options: [
      "L1",
      "L3 (level of the iliac crest)",
      "L5-S1 junction",
      "T12"
    ],
    correct: 1,
    explanation: "For a lateral lumbar spine projection, the CR is directed to the level of L3, which is at the level of the iliac crest (a key landmark). The iliac crest = L4-L5 interspace, so L3 is about 1-1.5 inches above the crest. This centers the image to include L1 through the sacrum. Remember: iliac crest = L4-L5, ASIS = S1-S2, and the umbilicus ≈ L3-L4."
  },
  {
    id: 18,
    category: "Patient Care",
    question: "Which of the following is a sign of anaphylactic shock from contrast media?",
    options: [
      "Elevated blood pressure",
      "Urticaria (hives), bronchospasm, and hypotension",
      "Increased urine output",
      "Mild nausea only"
    ],
    correct: 1,
    explanation: "Anaphylactic shock is a severe, life-threatening allergic reaction to contrast media characterized by: urticaria (hives), bronchospasm (difficulty breathing), laryngeal edema (throat swelling), and severe hypotension (blood pressure drops). This is a medical emergency requiring immediate treatment with epinephrine, maintaining the airway, and calling the code team. A radiographer must know the location of emergency equipment and medications!"
  },
  {
    id: 19,
    category: "Equipment Operation",
    question: "The function of the X-ray tube's rotating anode is to:",
    options: [
      "Increase the quantity of X-rays produced",
      "Distribute the heat over a larger area to prevent damage",
      "Increase the energy of the X-ray beam",
      "Filter out low-energy photons"
    ],
    correct: 1,
    explanation: "The rotating anode distributes heat over a larger area of the target disc, preventing thermal damage to the anode. A stationary target would concentrate all heat in one small area, quickly damaging the anode surface. The rotating anode spins at 3,300-10,000 RPM, creating a larger effective focal track. This allows higher tube loading (higher mAs techniques) which is essential for most clinical imaging."
  },
  {
    id: 20,
    category: "Image Production",
    question: "Which of the following changes will INCREASE patient dose the most?",
    options: [
      "Increasing kVp by 15%",
      "Doubling the mAs",
      "Decreasing SID from 72\" to 40\"",
      "Removing the grid"
    ],
    correct: 1,
    explanation: "Doubling the mAs directly doubles the patient dose since mAs has a LINEAR relationship with dose. Increasing kVp by 15% would increase overall exposure but also increases penetration, potentially reducing repeat exposures. Decreasing SID increases dose to the area irradiated but is controlled by technique adjustments. Removing the grid actually REDUCES dose (since you'd lower mAs to compensate). Remember: mAs is directly proportional to dose."
  },
];

const CATEGORIES = [...new Set(QUESTION_BANK.map((q) => q.category))];

export default function QuizPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [categoryScores, setCategoryScores] = useState({});
  const [questions, setQuestions] = useState([]);
  const [quizStarted, setQuizStarted] = useState(false);

  useEffect(() => {
    startQuiz("All");
  }, []);

  const startQuiz = (category) => {
    const filtered =
      category === "All"
        ? [...QUESTION_BANK]
        : QUESTION_BANK.filter((q) => q.category === category);
    // Shuffle
    const shuffled = filtered.sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore({ correct: 0, total: 0 });
    setSelectedCategory(category);
    setQuizStarted(true);
  };

  const handleAnswer = (index) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    setShowExplanation(true);

    const isCorrect = index === questions[currentIndex].correct;
    const cat = questions[currentIndex].category;

    setScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
    }));

    setCategoryScores((prev) => ({
      ...prev,
      [cat]: {
        correct: (prev[cat]?.correct || 0) + (isCorrect ? 1 : 0),
        total: (prev[cat]?.total || 0) + 1,
      },
    }));
  };

  const nextQuestion = () => {
    setSelectedAnswer(null);
    setShowExplanation(false);
    setCurrentIndex((prev) => prev + 1);
  };

  const currentQ = questions[currentIndex];
  const isFinished = currentIndex >= questions.length && quizStarted;

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Top Bar */}
      <header className="glass px-6 py-3 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <span className="text-xl">🩻</span>
            <span className="gradient-text">RadStudy AI</span>
          </Link>
          <span className="text-gray-600 text-sm">|</span>
          <span className="text-sm text-gray-400">Practice Quiz</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/study" className="btn-secondary text-sm py-1.5 px-3">
            🤖 AI Tutor
          </Link>
          <Link href="/" className="text-sm text-gray-500 hover:text-white transition">
            Home
          </Link>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Category Filter */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">📝 Practice Questions</h1>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => startQuiz("All")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                selectedCategory === "All"
                  ? "bg-indigo-500 text-white"
                  : "bg-[var(--surface)] text-gray-400 hover:text-white border border-gray-700"
              }`}
            >
              All Topics ({QUESTION_BANK.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => startQuiz(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  selectedCategory === cat
                    ? "bg-indigo-500 text-white"
                    : "bg-[var(--surface)] text-gray-400 hover:text-white border border-gray-700"
                }`}
              >
                {cat} ({QUESTION_BANK.filter((q) => q.category === cat).length})
              </button>
            ))}
          </div>
        </div>

        {/* Score Bar */}
        {score.total > 0 && (
          <div className="card mb-6 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div>
                <span className="text-2xl font-bold gradient-text">
                  {Math.round((score.correct / score.total) * 100)}%
                </span>
                <p className="text-xs text-gray-500">Accuracy</p>
              </div>
              <div>
                <span className="text-lg font-bold text-emerald-400">
                  {score.correct}
                </span>
                <span className="text-gray-500">/{score.total}</span>
                <p className="text-xs text-gray-500">Correct</p>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              Question {Math.min(currentIndex + 1, questions.length)} of {questions.length}
            </div>
          </div>
        )}

        {/* Quiz Content */}
        {isFinished ? (
          <div className="card text-center py-12">
            <div className="text-5xl mb-4">
              {score.correct / score.total >= 0.75 ? "🎉" : score.correct / score.total >= 0.5 ? "💪" : "📚"}
            </div>
            <h2 className="text-2xl font-bold mb-2">Quiz Complete!</h2>
            <p className="text-4xl font-extrabold gradient-text mb-2">
              {Math.round((score.correct / score.total) * 100)}%
            </p>
            <p className="text-gray-400 mb-6">
              {score.correct} out of {score.total} correct
            </p>

            {/* Category breakdown */}
            <div className="text-left max-w-md mx-auto mb-8">
              <h3 className="font-bold mb-3 text-sm text-gray-400">Performance by Topic:</h3>
              {Object.entries(categoryScores).map(([cat, data]) => (
                <div key={cat} className="flex items-center justify-between py-2 border-b border-gray-800">
                  <span className="text-sm">{cat}</span>
                  <span
                    className={`text-sm font-bold ${
                      data.correct / data.total >= 0.75
                        ? "text-emerald-400"
                        : data.correct / data.total >= 0.5
                        ? "text-yellow-400"
                        : "text-red-400"
                    }`}
                  >
                    {data.correct}/{data.total} ({Math.round((data.correct / data.total) * 100)}%)
                  </span>
                </div>
              ))}
            </div>

            <div className="flex gap-3 justify-center">
              <button onClick={() => startQuiz(selectedCategory)} className="btn-primary">
                🔁 Try Again
              </button>
              <Link href="/study" className="btn-secondary">
                🤖 Ask AI Tutor
              </Link>
            </div>

            {score.correct / score.total < 0.75 && (
              <p className="text-sm text-gray-500 mt-4">
                💡 Tip: Try the AI Tutor to review topics you missed!
              </p>
            )}
          </div>
        ) : currentQ ? (
          <div className="card">
            {/* Category badge */}
            <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-4">
              {currentQ.category}
            </span>

            <h2 className="text-lg font-bold mb-6 leading-relaxed">
              {currentQ.question}
            </h2>

            <div className="space-y-3 mb-6">
              {currentQ.options.map((option, i) => {
                let className = "quiz-option";
                if (selectedAnswer !== null) {
                  if (i === currentQ.correct) className += " correct";
                  else if (i === selectedAnswer && i !== currentQ.correct)
                    className += " incorrect";
                } else if (selectedAnswer === i) {
                  className += " selected";
                }

                return (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    className={className}
                    disabled={selectedAnswer !== null}
                  >
                    <span className="inline-flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-[var(--surface-light)] flex items-center justify-center text-sm font-bold shrink-0">
                        {String.fromCharCode(65 + i)}
                      </span>
                      {option}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {showExplanation && (
              <div className="animate-slide-in">
                <div
                  className={`p-4 rounded-xl mb-4 ${
                    selectedAnswer === currentQ.correct
                      ? "bg-emerald-500/10 border border-emerald-500/30"
                      : "bg-red-500/10 border border-red-500/30"
                  }`}
                >
                  <p className="font-bold mb-2">
                    {selectedAnswer === currentQ.correct
                      ? "✅ Correct!"
                      : `❌ Incorrect — The answer is ${String.fromCharCode(65 + currentQ.correct)}`}
                  </p>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {currentQ.explanation}
                  </p>
                </div>

                <div className="flex gap-3">
                  <button onClick={nextQuestion} className="btn-primary flex-1 justify-center">
                    {currentIndex < questions.length - 1 ? "Next Question →" : "See Results"}
                  </button>
                  <Link
                    href={`/study?q=${encodeURIComponent("Explain more about: " + currentQ.question)}`}
                    className="btn-secondary"
                  >
                    🤖 Ask AI
                  </Link>
                </div>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
