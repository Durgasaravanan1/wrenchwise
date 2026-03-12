


import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  BarChart3,
  Brain,
  Layers,
  Target,
  Network,
  MessageCircle,
  Bot,
  Landmark,
  HeartPulse,
  ShoppingCart,
  Building2,
  Map,
  Award,
  GraduationCap,
  BookAIcon,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Users,
  Building,
  Globe,
  Rocket
} from "lucide-react";

export default function AIML70BeautifulPage() {
  const industryIcons = {
    FinTech: Landmark,
    Healthcare: HeartPulse,
    "E-Commerce": ShoppingCart,
    Enterprise: Building2,
    "Smart City": Map,
  };

  const emerald = {
    gradient: "from-emerald-500 to-teal-600",
    lightGradient: "from-emerald-50 to-teal-50",
    text: "text-emerald-600",
    border: "border-emerald-200",
    bg: "bg-emerald-50",
    darkBg: "bg-emerald-100",
  };

  // Industry cards data with consistent theme
  const industryCards = [
    {
      title: "FinTech",
      icon: Landmark,
      description: "Build AI systems for risk modeling, fraud detection, and intelligent financial advisory",
      features: ["Credit Scoring", "Fraud Detection", "Algorithmic Trading"],
    },
    {
      title: "Healthcare",
      icon: HeartPulse,
      description: "Develop diagnostic tools, patient outcome predictors, and clinical workflow automation",
      features: ["Disease Prediction", "Medical Imaging", "Patient Triage"],
    },
    {
      title: "E-Commerce",
      icon: ShoppingCart,
      description: "Create recommendation engines, customer analytics, and inventory optimization systems",
      features: ["Recommendations", "Customer Analytics", "Demand Forecasting"],
    },
    {
      title: "Enterprise",
      icon: Building2,
      description: "Build automation solutions, attrition predictors, and productivity enhancement tools",
      features: ["Process Automation", "HR Analytics", "Resource Optimization"],
    },
    {
      title: "Smart City",
      icon: Map,
      description: "Implement traffic management, energy optimization, and public safety intelligence",
      features: ["Traffic AI", "Energy Grid", "Emergency Response"],
    },
  ];

  const phases = [
    {
      phase: "PHASE 0",
      title: "AI & Data Foundations",
      duration: "Days 1–4",
      icon: Layers,
      topics: [
        "Data lifecycle & AI workflow",
        "Responsible AI principles",
        "KPI mapping to data",
        "Industry problem framing",
      ],
      miniProjects: [
        "AI strategy blueprint",
        "Risk assessment framework",
        "KPI mapping system",
      ],
      capstone: "AI Architecture Blueprint",
      industries: [
        { title: "FinTech", desc: "Credit scoring design" },
        { title: "Healthcare", desc: "Outcome prediction planning" },
        { title: "E-Commerce", desc: "Customer behaviour analysis" },
        { title: "Enterprise", desc: "Automation blueprint" },
        { title: "Smart City", desc: "Traffic AI planning" },
      ],
    },
    {
      phase: "PHASE 1",
      title: "Python & Data Engineering",
      duration: "Days 5–12",
      icon: BarChart3,
      topics: [
        "Python Fundamentals",
        "OOP & Automation",
        "NumPy & Pandas",
        "MySql Integration",
        "Streamlit Applications",
      ],
      miniProjects: ["Automation app", "Data pipeline", "Automated EDA Tool"],
      capstone: "Deploy Web Application",
      industries: [
        { title: "FinTech", desc: "Transaction pipeline" },
        { title: "Healthcare", desc: "Clinical Processing" },
        { title: "E-Commerce", desc: "Product pipeline" },
        { title: "Enterprise", desc: "Operations ingestion" },
        { title: "Smart City", desc: "IoT aggregation" },
      ],
    },
    {
      phase: "PHASE 2",
      title: "Statistics & BI",
      duration: "Days 13–26",
      icon: BarChart3,
      topics: [
        "Probability theory",
        "Hypothesis testing",
        "Bayesian inference",
        "Outlier detection",
      ],
      miniProjects: ["A/B testing engine", "BI dashboard", "Integrity checker"],
      capstone: "Recommendation Intelligence System",
      industries: [
        { title: "FinTech", desc: "Risk modeling" },
        { title: "Healthcare", desc: "Disease estimation" },
        { title: "E-Commerce", desc: "Campaign analytics" },
        { title: "Enterprise", desc: "Attrition analysis" },
        { title: "Smart City", desc: "Congestion trends" },
      ],
    },
    {
      phase: "PHASE 3",
      title: "Feature Engineering",
      duration: "Days 27–35",
      icon: Target,
      topics: [
        "Feature pipelines",
        "Time-series analysis",
        "Encoding & Transformation",
        "NLP Feature Extraction",
        
      ],
      miniProjects: ["Feature Pipeline Orchestrator", "Stationarity Transformation Engine", "Unstructured Data Featurization"],
      capstone: "Computervision Preprocessing",
      industries: [
        { title: "FinTech", desc: "Transaction Feature Engineering" },
        { title: "Healthcare", desc: "Clinical Data Transformation" },
        { title: "E-Commerce", desc: "Customers Feature Extraction" },
        { title: "Enterprise", desc: "Operational Feature Pipelines" },
        { title: "Smart City", desc: "Uraban Sensor Data Featurization" },
      ],
    },
    {
      phase: "PHASE 4",
      title: "Machine Learning",
      duration: "Days 36–56",
      icon: Brain,
      topics: [
        "Regression models",
        "Classification",
        "Clustering",
        "Model validation",
      ],
      miniProjects: [
        "Revenue predictor",
        "Spam classifier",
        "Segmentation engine",
      ],
      capstone: "Predictive Engine",
      industries: [
        { title: "FinTech", desc: "Credit scoring ML" },
        { title: "Healthcare", desc: "Disease predictor" },
        { title: "E-Commerce", desc: "Recommendation system" },
        { title: "Enterprise", desc: "Attrition ML" },
        { title: "Smart City", desc: "Traffic ML" },
      ],
    },
    {
      phase: "PHASE 5",
      title: "Deep Learning",
      duration: "Days 57–80",
      icon: Network,
      topics: [
        "Neural networks",
        "CNN models",
        "Object detection",
        "NLP embeddings",
      ],
      miniProjects: ["ANN model", "CNN system", "Sentiment engine"],
      capstone: "Multimodal AI System",
      industries: [
        { title: "FinTech", desc: "Financial sentiment AI" },
        { title: "Healthcare", desc: "Medical imaging AI" },
        { title: "E-Commerce", desc: "Image search AI" },
        { title: "Enterprise", desc: "Document classifier" },
        { title: "Smart City", desc: "Monitoring AI" },
      ],
    },
    {
      phase: "PHASE 6",
      title: "Generative AI",
      duration: "Days 81–96",
      icon: MessageCircle,
      topics: [
        "Prompt engineering",
        "Transformers",
        "RAG systems",
        "Vector databases",
      ],
      miniProjects: ["RAG chatbot", "LLM fine-tuning", "AI Generator Engine"],
      capstone: "Enterprise Copilot",
      industries: [
        { title: "FinTech", desc: "AI advisory bot" },
        { title: "Healthcare", desc: "Clinical summarizer" },
        { title: "E-Commerce", desc: "AI assistant" },
        { title: "Enterprise", desc: "Meeting AI" },
        { title: "Smart City", desc: "Policy assistant" },
      ],
    },
    {
      phase: "PHASE 7",
      title: "Agentic AI",
      duration: "Days 97–114",
      icon: Bot,
      topics: [
        "AI agents",
        "Tool integration",
        "Multi Agent Orchestration",
        "Workflow automation",
      ],
      miniProjects: ["AI agent with RAG", "Multi-tool agent", "MultiAgent Automation engine"],
      capstone: "Multi-Agent Platform",
      industries: [
        { title: "FinTech", desc: "Loan automation" },
        { title: "Healthcare", desc: "Triage AI" },
        { title: "E-Commerce", desc: "Inventory AI" },
        { title: "Enterprise", desc: "HR automation" },
        { title: "Smart City", desc: "Emergency AI" },
      ],
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* HERO SECTION - You can add your hero component here */}

      {/* INDUSTRY PATHS SECTION */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-white to-emerald-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
          >
            <span className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Sparkles className="h-4 w-4" />
              Specialized Tracks
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Choose Your Industry Path
            </h2>
            <p className="text-lg text-gray-600">
              Tailor your learning journey with domain-specific projects and real-world applications. 
              Each path delivers industry-ready expertise through hands-on AI implementation.
            </p>
          </motion.div>

          {/* Industry Cards Grid - Consistent Theme */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
            {industryCards.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <motion.div
                  key={industry.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className={`group bg-white border ${emerald.border} rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer`}
                >
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl ${emerald.bg} border ${emerald.border} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`h-7 w-7 ${emerald.text}`} />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {industry.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {industry.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2">
                    {industry.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-gray-500">
                        <CheckCircle className={`h-3 w-3 ${emerald.text}`} />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Hover Indicator */}
             
                </motion.div>
              );
            })}
          </div>

          {/* Industry Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-12 flex flex-wrap justify-center items-center gap-6 md:gap-10"
          >

      

          </motion.div>
        </div>
      </section>

      {/* PHASES SECTION */}
      <section className="py-8 md:py-10 px-4">
        <div className="max-w-6xl mx-auto space-y-4 md:space-y-6">
          {phases.map((phase, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`bg-white border-l-4 ${emerald.border.replace('border-', 'border-')} rounded-xl shadow-md p-4 md:p-6 hover:shadow-lg transition-shadow`}
              style={{ borderLeftColor: '#10b981' }}
            >
              {/* Two Column Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* LEFT DIV - Phase Heading + Core Topics */}
                <div className="space-y-4">
                  {/* Phase Heading */}
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-br ${emerald.gradient} text-white shrink-0`}
                    >
                      <phase.icon size={22} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h2 className="text-lg md:text-xl font-bold break-words">
                        {phase.phase} – {phase.title}
                      </h2>
                      <p className="text-xs md:text-sm text-gray-500">
                        {phase.duration}
                      </p>
                    </div>
                  </div>

                  {/* Core Topics */}
                  <div>
                    <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
                      <BookAIcon size={18} className={emerald.text} />
                      Core Topics
                    </h3>
                    <ul className="space-y-2">
                      {phase.topics.map((t, idx) => (
                        <li key={idx} className="flex gap-2 text-xs md:text-sm">
                          <CheckCircle
                            size={16}
                            className={`${emerald.text} shrink-0 mt-0.5`}
                          />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* RIGHT DIV - Capstone + Mini Projects - Centered */}
                <div className="flex justify-center">
                  <div className="space-y-4 w-full max-w-md">
                    {/* Capstone Project */}
                    <div>
                      <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-lg px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Award size={16} className="text-amber-600 shrink-0" />
                          <div>
                            <span className="text-xs font-semibold text-amber-700 block">
                              Capstone Project
                            </span>
                            <span className="text-xs md:text-sm font-bold text-amber-800">
                              {phase.capstone}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Mini Projects */}
                    <div>
                      <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
                        <Target size={18} className={emerald.text} />
                        Mini Projects
                      </h3>
                      <ul className="space-y-2">
                        {phase.miniProjects.map((p, idx) => (
                          <li key={idx} className="flex gap-2 text-xs md:text-sm">
                            <CheckCircle
                              size={16}
                              className={`${emerald.text} shrink-0 mt-0.5`}
                            />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Industry Applications - Highlighted Cards with Bold Text */}
              <div className={`${emerald.bg} rounded-lg p-4 mt-6 border ${emerald.border}`}>
                <p className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <Sparkles className={`h-4 w-4 ${emerald.text}`} />
                  Industry Applications
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                  {phase.industries.map((ind, idx) => {
                    const Icon = industryIcons[ind.title];
                    return (
                      <motion.div
                        key={idx}
                        whileHover={{ scale: 1.05, y: -2 }}
                        className="bg-white rounded-lg p-3 text-center shadow-sm hover:shadow-md transition-all duration-300 border border-emerald-100"
                      >
                        <div className={`w-10 h-10 mx-auto ${emerald.bg} rounded-lg flex items-center justify-center mb-2`}>
                          <Icon className={`h-5 w-5 ${emerald.text}`} />
                        </div>
                        <p className="font-extrabold text-sm text-gray-900 mb-1">
                          {ind.title}
                        </p>
                        <p className="text-xs font-bold text-gray-700 leading-tight">
                          {ind.desc}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* GRADUATE OUTCOME */}
      <section className="bg-white py-12 md:py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <Award className="h-12 w-12 md:h-16 md:w-16 text-yellow-500 mx-auto mb-4" />
          <h3 className="text-2xl md:text-3xl font-bold mb-6">
            Graduate Outcome
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4">
            {[
              "15+ Mini Projects",
              "5+ Capstone Projects",
              "1 Deployed Platform",
              "ML/DL/GenAI/Agentic",
              "Enterprise Architecture",
              "Industry-Ready Certification",
            ].map((o, i) => (
              <div
                key={i}
                className="flex items-center justify-center gap-1 md:gap-2 bg-emerald-50 border border-emerald-100 rounded-lg py-2 md:py-3 px-2"
              >
                <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                <span className="text-xs md:text-sm font-bold">{o}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}


<section className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white px-4">
  <div className="max-w-lg mx-auto text-center">
    <h2 className="text-3xl md:text-4xl font-bold mb-4">
      Simple, Transparent Pricing
    </h2>
    <p className="text-sm md:text-base text-gray-600 mb-8 md:mb-10">
      Complete 7-phase AI/ML mastery program
    </p>

    <div
      className={`bg-gradient-to-r ${emerald.gradient} p-1 rounded-2xl shadow-2xl`}
    >
      <div className="bg-white rounded-xl p-6 md:p-8">
        
        {/* 🔥 Updated Icon */}
        <div
          className={`w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${emerald.gradient} flex items-center justify-center text-white`}
        >
          <Rocket size={28} />
        </div>

        <h3 className="text-xl md:text-2xl font-bold mb-2">
          Full Program Access
        </h3>

        <div className="flex flex-wrap justify-center items-center gap-2 md:gap-3 mb-4">
          <span className="text-3xl md:text-5xl font-bold">
            ₹1,20,000
          </span>
          <span className="text-lg md:text-xl text-gray-400 line-through">
            ₹1,50,000
          </span>
        </div>

        <ul className="text-left space-y-2 mb-6">
          {[
            "All 7 Phases",
            "15+ Mini Projects",
            "5+ Capstone Projects",
            "1 Deployed AI Platform",
            "Certification Included",
            "Lifetime Access",
          ].map((f, i) => (
            <li key={i} className="flex gap-2 text-xs md:text-sm">
              <CheckCircle
                size={16}
                className="text-emerald-500 shrink-0"
              />
              <span className="font-medium">{f}</span>
            </li>
          ))}
        </ul>

        <Link to="/aiml/checkout" className="block">
          <button
            className={`w-full bg-gradient-to-r ${emerald.gradient} text-white py-3 md:py-4 rounded-xl font-semibold text-base md:text-lg flex items-center justify-center gap-2 hover:shadow-lg transition-shadow hover:scale-105 transform duration-200`}
          >
            <BookAIcon size={18} /> Enroll Now <ArrowRight size={18} />
          </button>
        </Link>

        {/* ✅ Updated Offer Tag */}
        <div className="mt-4 flex justify-center">
          <span className="px-4 py-1 bg-emerald-50 text-emerald-600 text-xs font-semibold rounded-full border border-emerald-200">
            ✨ Lifetime Access · Limited Time Offer
          </span>
        </div>

      </div>
    </div>
  </div>
</section>

   
    </div>
  );
}