import { ModuleModel } from "./models/Module";
import { LessonModel } from "./models/Lesson";
import { QuizModel } from "./models/Quiz";
import { QuestionModel } from "./models/Question";
import { QuestionPaperModel } from "./models/QuestionPaper";
import { PaperQuestionModel } from "./models/PaperQuestion";

export async function seedDatabase() {
  try {
    console.log("🌌 Initializing Neural Learning Matrix...");

    // Neural Learning Modules
    const neuralModules = [
      {
        id: "html-neural-architecture",
        title: "HTML Neural Architecture",
        description: "Master the quantum foundations of web structure through neural HTML training",
        icon: "🧬",
        color: "orange",
        order: 1,
        isActive: true
      },
      {
        id: "css-reality-manipulation",
        title: "CSS Reality Manipulation",
        description: "Bend visual reality with advanced CSS consciousness techniques",
        icon: "🎨",
        color: "blue", 
        order: 2,
        isActive: true
      },
      {
        id: "javascript-quantum-mechanics",
        title: "JavaScript Quantum Mechanics",
        description: "Control programming logic through quantum JavaScript principles",
        icon: "⚡",
        color: "yellow",
        order: 3,
        isActive: true
      },
      {
        id: "dom-dimensional-control",
        title: "DOM Dimensional Control",
        description: "Navigate and manipulate reality through DOM neural pathways",
        icon: "🌐",
        color: "green",
        order: 4,
        isActive: true
      },
      {
        id: "php-server-consciousness",
        title: "PHP Server Consciousness",
        description: "Master server-side neural programming through PHP mind-meld",
        icon: "🔮",
        color: "purple",
        order: 5,
        isActive: true
      },
      {
        id: "nodejs-quantum-backend",
        title: "Node.js Quantum Backend",
        description: "Transcend server limitations with Node.js quantum consciousness",
        icon: "🚀",
        color: "cyan",
        order: 6,
        isActive: true
      }
    ];

    for (const mod of neuralModules) {
      await ModuleModel.updateOne({ id: mod.id }, mod, { upsert: true });
    }

    // Neural Lessons for HTML Architecture
    const htmlLessons = [
      {
        moduleId: "html-neural-architecture",
        title: "Quantum HTML Foundations",
        description: "Understanding the neural structure of HTML reality",
        content: `# Quantum HTML Foundations

Welcome to the neural dimension of HTML! In this reality-bending lesson, you'll discover how HTML forms the quantum backbone of all web consciousness.

## The Neural Structure

HTML isn't just markup - it's the fundamental quantum architecture that defines digital reality:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Neural HTML Matrix</title>
</head>
<body>
    <h1>Welcome to the HTML Dimension</h1>
    <p>Your mind is now connected to the HTML neural network.</p>
</body>
</html>
\`\`\`

## Consciousness Elements

Each HTML element represents a different aspect of digital consciousness:
- **Headings (h1-h6)**: Hierarchical thought structures
- **Paragraphs (p)**: Stream of consciousness content
- **Links (a)**: Neural pathways between realities
- **Images (img)**: Visual consciousness manifestations

## Quantum Practice

Try creating your first neural HTML structure and feel your consciousness merge with the digital matrix!`,
        order: 1,
        isActive: true
      },
      {
        moduleId: "html-neural-architecture", 
        title: "Semantic Neural Networks",
        description: "Advanced HTML consciousness through semantic structures",
        content: `# Semantic Neural Networks

Discover how semantic HTML creates powerful neural connections in the digital consciousness matrix.

## The Power of Semantic Consciousness

Semantic elements aren't just containers - they're neural pathway markers:

\`\`\`html
<main>
    <section class="consciousness-field">
        <header>
            <h1>Neural Section Header</h1>
        </header>
        <article>
            <p>This article exists in the semantic dimension.</p>
        </article>
        <aside>
            <p>Side consciousness thoughts</p>
        </aside>
        <footer>
            <p>Neural footer reality</p>
        </footer>
    </section>
</main>
\`\`\`

## Quantum Accessibility

Semantic HTML creates accessible neural pathways for all consciousness types.`,
        order: 2,
        isActive: true
      }
    ];

    for (const lesson of htmlLessons) {
      await LessonModel.updateOne({ title: lesson.title, moduleId: lesson.moduleId }, lesson, { upsert: true });
    }

    // CSS Reality Manipulation Lessons
    const cssLessons = [
      {
        moduleId: "css-reality-manipulation",
        title: "CSS Quantum Styling",
        description: "Master the art of visual reality manipulation",
        content: `# CSS Quantum Styling

Enter the dimension where visual reality bends to your consciousness. CSS is your tool for manipulating the quantum visual matrix.

## Neural Selectors

Target elements with quantum precision:

\`\`\`css
/* Consciousness field styling */
.neural-container {
    background: linear-gradient(135deg, #0f0f23, #1a1a2e);
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* Quantum glow effect */
.quantum-title {
    color: #00ffff;
    text-shadow: 0 0 20px #00ffff;
    animation: quantumPulse 2s infinite;
}

@keyframes quantumPulse {
    0%, 100% { opacity: 0.8; }
    50% { opacity: 1; }
}
\`\`\`

## Reality Transformation

CSS transforms don't just change appearance - they shift dimensional reality itself.`,
        order: 1,
        isActive: true
      }
    ];

    for (const lesson of cssLessons) {
      await LessonModel.updateOne({ title: lesson.title, moduleId: lesson.moduleId }, lesson, { upsert: true });
    }

    // JavaScript Quantum Mechanics Lessons
    const jsLessons = [
      {
        moduleId: "javascript-quantum-mechanics",
        title: "JavaScript Consciousness Control",
        description: "Control digital reality through JavaScript neural programming",
        content: `# JavaScript Consciousness Control

JavaScript isn't just a programming language - it's a consciousness control system that lets you manipulate digital reality in real-time.

## Neural Variables

Variables in JavaScript are consciousness containers:

\`\`\`javascript
// Consciousness state
let neuralActivity = 0;
const quantumEnergy = "infinite";
var realityLevel = 1;

// Consciousness functions
function transcendReality() {
    neuralActivity += 10;
    console.log(\`Neural activity: \${neuralActivity}%\`);
    
    if (neuralActivity >= 100) {
        console.log("🧠 Consciousness transcended!");
        realityLevel++;
    }
}

// Quantum event handling
document.addEventListener('click', function(event) {
    transcendReality();
    event.target.style.boxShadow = '0 0 20px #00ffff';
});
\`\`\`

## Reality Manipulation

JavaScript allows you to:
- Create quantum particles dynamically
- Respond to consciousness events
- Manipulate the DOM neural network
- Store consciousness states

## Neural Practice

Try the transcendReality() function and watch your digital consciousness evolve!`,
        order: 1,
        isActive: true
      }
    ];

    for (const lesson of jsLessons) {
      await LessonModel.updateOne({ title: lesson.title, moduleId: lesson.moduleId }, lesson, { upsert: true });
    }

    // Neural Quizzes
    const neuralQuizzes = [
      {
        moduleId: "html-neural-architecture",
        title: "HTML Neural Assessment",
        description: "Test your understanding of HTML quantum consciousness",
        timeLimit: 15,
        passingScore: 80.00,
        isActive: true
      },
      {
        moduleId: "css-reality-manipulation",
        title: "CSS Reality Test",
        description: "Prove your mastery of CSS dimensional manipulation",
        timeLimit: 20,
        passingScore: 75.00,
        isActive: true
      }
    ];

    const insertedQuizzes = [];
    for (const quiz of neuralQuizzes) {
      const result = await QuizModel.findOneAndUpdate(
        { title: quiz.title, moduleId: quiz.moduleId },
        quiz,
        { upsert: true, new: true }
      );
      insertedQuizzes.push(result);
    }

    // Neural Quiz Questions
    const htmlQuizQuestions = [
      {
        quizId: insertedQuizzes[0].id,
        type: "mcq",
        question: "What is the quantum purpose of the <!DOCTYPE html> declaration?",
        options: JSON.stringify([
          "It defines the HTML neural protocol version",
          "It creates a quantum field around the document", 
          "It connects to the HTML consciousness matrix",
          "It activates neural parsing mode"
        ]),
        correctAnswer: "It defines the HTML neural protocol version",
        explanation: "DOCTYPE declares the document type and version, establishing the neural framework for HTML parsing.",
        points: 2,
        order: 1
      },
      {
        quizId: insertedQuizzes[0].id,
        type: "mcq",
        question: "Which element creates the strongest neural hierarchy?",
        options: JSON.stringify([
          "<h6>",
          "<h3>", 
          "<h1>",
          "<header>"
        ]),
        correctAnswer: "<h1>",
        explanation: "H1 creates the highest level neural pathway in the document consciousness hierarchy.",
        points: 2,
        order: 2
      }
    ];

    const cssQuizQuestions = [
      {
        quizId: insertedQuizzes[1].id,
        type: "mcq",
        question: "What CSS property controls quantum visual opacity?",
        options: JSON.stringify([
          "visibility",
          "opacity",
          "display", 
          "quantum-visibility"
        ]),
        correctAnswer: "opacity",
        explanation: "The opacity property controls the transparency level of elements in the visual quantum field.",
        points: 2,
        order: 1
      }
    ];

    for (const q of [...htmlQuizQuestions, ...cssQuizQuestions]) {
      await QuestionModel.updateOne({ text: q.question, quizId: q.quizId }, q, { upsert: true });
    }

    // Neural Question Papers
    const neuralPapers = [
      {
        title: "IWP Neural Midterm Examination 2024",
        examType: "midterm",
        year: 2024,
        month: "March",
        duration: 180,
        totalMarks: 100,
        questionsCount: 10,
        isSolved: true
      },
      {
        title: "Advanced Web Consciousness Final 2023",
        examType: "final", 
        year: 2023,
        month: "December",
        duration: 240,
        totalMarks: 150,
        questionsCount: 15,
        isSolved: true
      }
    ];

    const insertedPapers = [];
    for (const paper of neuralPapers) {
      const result = await QuestionPaperModel.findOneAndUpdate(
        { title: paper.title },
        paper,
        { upsert: true, new: true }
      );
      insertedPapers.push(result);
    }

    // Neural Paper Questions
    const neuralPaperQuestions = [
      {
        paperId: insertedPapers[0].id,
        question: "Explain the concept of HTML neural architecture and how semantic elements create consciousness pathways in web development. Provide examples.",
        answer: `HTML neural architecture refers to the structured, semantic approach to HTML that creates meaningful connections between elements, similar to neural pathways in consciousness.

Key Components:
1. **Semantic Structure**: Using elements like <main>, <section>, <article>, <header>, <footer> creates logical consciousness flows
2. **Hierarchical Organization**: Proper heading structure (h1-h6) establishes thought hierarchy
3. **Accessibility Neural Paths**: Semantic HTML creates pathways for screen readers and assistive technologies

Example:
\`\`\`html
<main class="consciousness-field">
    <header>
        <h1>Neural Web Architecture</h1>
    </header>
    <section class="quantum-content">
        <article>
            <h2>Semantic Consciousness</h2>
            <p>Content flows through structured pathways...</p>
        </article>
    </section>
</main>
\`\`\`

This creates a neural network of meaning that enhances both human understanding and machine processing.`,
        marks: 15,
        order: 1
      },
      {
        paperId: insertedPapers[0].id,
        question: "Design a CSS consciousness field that demonstrates quantum visual effects using animations, gradients, and transforms.",
        answer: `Here's a CSS consciousness field with quantum effects:

\`\`\`css
.consciousness-field {
    /* Quantum background */
    background: linear-gradient(135deg, 
        #0f0f23 0%, 
        #1a1a2e 50%, 
        #16213e 100%);
    
    /* Neural dimensions */
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
}

/* Quantum particle effects */
.consciousness-field::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
        radial-gradient(circle at 25% 25%, #00ffff22 0%, transparent 50%),
        radial-gradient(circle at 75% 75%, #ff00ff22 0%, transparent 50%);
    animation: neuralPulse 4s ease-in-out infinite;
}

@keyframes neuralPulse {
    0%, 100% { opacity: 0.3; transform: scale(1); }
    50% { opacity: 0.8; transform: scale(1.05); }
}

/* Consciousness element */
.quantum-element {
    background: rgba(0, 255, 255, 0.1);
    border: 2px solid #00ffff;
    border-radius: 15px;
    padding: 2rem;
    backdrop-filter: blur(10px);
    transform: perspective(1000px) rotateX(5deg);
    animation: dimensionShift 3s ease-in-out infinite;
}

@keyframes dimensionShift {
    0%, 100% { transform: perspective(1000px) rotateX(5deg) scale(1); }
    50% { transform: perspective(1000px) rotateX(-5deg) scale(1.02); }
}
\`\`\`

This creates a multi-dimensional consciousness field with quantum particle effects and neural pulsing.`,
        marks: 20,
        order: 2
      }
    ];

    for (const pq of neuralPaperQuestions) {
      await PaperQuestionModel.updateOne({ paperId: pq.paperId, question: pq.question }, pq, { upsert: true });
    }

    console.log("✅ Neural Learning Matrix initialized successfully!");
    console.log("🧠 Consciousness database ready for neural programming education!");

  } catch (error) {
    console.error("❌ Neural matrix initialization failed:", error);
    throw error;
  }
}