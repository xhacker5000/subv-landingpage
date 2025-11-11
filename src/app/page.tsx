import {
  Upload,
  Languages,
  Download,
  CheckCircle2,
  Globe,
  Clock,
  Edit3,
  Video,
  DollarSign,
  Users
} from 'lucide-react'

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "subv.ai",
    "applicationCategory": "MultimediaApplication",
    "operatingSystem": "Web",
    "description": "An AI-powered SaaS platform to automatically transcribe, translate, and add multi-language subtitles to videos.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "150"
    }
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
        <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-blue-600">subv.ai</div>
              <div className="hidden md:flex items-center space-x-8">
                <a href="#features" className="text-gray-700 hover:text-blue-600 transition">Features</a>
                <a href="#how-it-works" className="text-gray-700 hover:text-blue-600 transition">How It Works</a>
                <a href="#faq" className="text-gray-700 hover:text-blue-600 transition">FAQ</a>
                <a href="#pricing" className="text-gray-700 hover:text-blue-600 transition">Pricing</a>
              </div>
              <div className="flex items-center space-x-4">
                <a href="#login" className="text-gray-700 hover:text-blue-600 transition">Sign In</a>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
                  Get Started Free
                </button>
              </div>
            </div>
          </nav>
        </header>

        <main>
          {/* Hero Section */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              AI Video Subtitle Translation for Global Reach
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-4xl mx-auto leading-relaxed">
              Stop manually transcribing. Let subv.ai automatically generate, translate, and burn multi-language subtitles into your videos in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                Start Free Trial
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg hover:border-blue-600 hover:text-blue-600 transition font-semibold text-lg">
                Watch Demo
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-4">No credit card required • Process 3 videos free</p>
          </section>

          {/* Problem Section */}
          <section className="bg-gray-100 py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
                Why Manual Subtitling Fails (And Costs You Viewers)
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-xl shadow-md">
                  <Clock className="w-12 h-12 text-red-500 mb-4" aria-hidden="true" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Time Consuming</h3>
                  <p className="text-gray-600">
                    Manual transcription takes 4-6 hours for a 10-minute video. Time you could spend creating more content.
                  </p>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-md">
                  <DollarSign className="w-12 h-12 text-red-500 mb-4" aria-hidden="true" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">High Cost</h3>
                  <p className="text-gray-600">
                    Professional subtitle services charge $5-15 per minute. Costs add up quickly for regular content creators.
                  </p>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-md">
                  <Users className="w-12 h-12 text-red-500 mb-4" aria-hidden="true" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Limited Audience Reach</h3>
                  <p className="text-gray-600">
                    85% of videos are watched without sound. Without subtitles, you're losing most of your potential audience.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* How It Works Section */}
          <section id="how-it-works" className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
                How Our AI Subtitle Generator Works
              </h2>
              <div className="grid md:grid-cols-3 gap-12">
                <div className="text-center">
                  <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Upload className="w-10 h-10 text-blue-600" aria-hidden="true" />
                  </div>
                  <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                    1
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Upload Video</h3>
                  <p className="text-gray-600">
                    Simply drag and drop your video file or paste a YouTube/Vimeo URL. We support all major video formats.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Languages className="w-10 h-10 text-blue-600" aria-hidden="true" />
                  </div>
                  <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                    2
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Select Languages</h3>
                  <p className="text-gray-600">
                    Choose from 50+ languages for translation. Our AI automatically detects the source language.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Download className="w-10 h-10 text-blue-600" aria-hidden="true" />
                  </div>
                  <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                    3
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Download Subtitles</h3>
                  <p className="text-gray-600">
                    Get your subtitles in SRT, VTT, or burned directly into the video. Ready in minutes, not hours.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section id="features" className="bg-gradient-to-br from-blue-50 to-indigo-50 py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">
                Features Built for Content Creators
              </h2>
              <p className="text-xl text-gray-600 mb-12 text-center max-w-3xl mx-auto">
                Everything you need to make your videos accessible and reach a global audience
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-xl shadow-lg border border-blue-100">
                  <CheckCircle2 className="w-12 h-12 text-blue-600 mb-4" aria-hidden="true" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    99% Accurate Transcription
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Our advanced AI models achieve industry-leading accuracy in speech recognition, even with accents, background noise, and technical terminology. Manual review tools included for final touches.
                  </p>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-lg border border-blue-100">
                  <Globe className="w-12 h-12 text-blue-600 mb-4" aria-hidden="true" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Translation into 50+ Languages
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Reach viewers worldwide with professional-quality translations. Supports all major languages including Spanish, French, German, Chinese, Japanese, Korean, Arabic, and more.
                  </p>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-lg border border-blue-100">
                  <Video className="w-12 h-12 text-blue-600 mb-4" aria-hidden="true" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Automatic Timeline Synchronization (SRT/VTT Export)
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Perfectly timed subtitles with automatic synchronization. Export in standard formats (SRT, VTT, ASS) or burn directly into your video with customizable styling.
                  </p>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-lg border border-blue-100">
                  <Edit3 className="w-12 h-12 text-blue-600 mb-4" aria-hidden="true" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Online Subtitle Editor
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Fine-tune your subtitles with our intuitive online editor. Adjust timing, edit text, customize fonts, colors, and positioning. Real-time preview with your video.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section id="faq" className="py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
                Frequently Asked Questions (FAQ)
              </h2>

              <div className="space-y-6">
                <details className="bg-white p-6 rounded-xl shadow-md group">
                  <summary className="text-xl font-bold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                    <span>How accurate is the AI translation?</span>
                    <span className="text-blue-600 text-2xl group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="text-gray-600 mt-4 leading-relaxed">
                    Our AI achieves 99% accuracy for transcription and professional-level translation quality comparable to human translators. We use state-of-the-art neural machine translation models trained on billions of multilingual text samples. For critical content, we recommend using our built-in editor to review and refine the output.
                  </p>
                </details>

                <details className="bg-white p-6 rounded-xl shadow-md group">
                  <summary className="text-xl font-bold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                    <span>What video formats do you support?</span>
                    <span className="text-blue-600 text-2xl group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="text-gray-600 mt-4 leading-relaxed">
                    We support all major video formats including MP4, MOV, AVI, MKV, WebM, and more. You can also directly import videos from YouTube, Vimeo, or other platforms by pasting the URL. Maximum file size is 5GB on the free plan and unlimited on paid plans.
                  </p>
                </details>

                <details className="bg-white p-6 rounded-xl shadow-md group">
                  <summary className="text-xl font-bold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                    <span>How long does it take to generate subtitles?</span>
                    <span className="text-blue-600 text-2xl group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="text-gray-600 mt-4 leading-relaxed">
                    Processing time is typically 1/4 the length of your video. A 10-minute video will have subtitles ready in about 2-3 minutes. This includes transcription, translation, and timeline synchronization. Longer videos may take proportionally longer, but you'll always get results much faster than manual subtitling.
                  </p>
                </details>

                <details className="bg-white p-6 rounded-xl shadow-md group">
                  <summary className="text-xl font-bold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                    <span>Can I edit the subtitles after generation?</span>
                    <span className="text-blue-600 text-2xl group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="text-gray-600 mt-4 leading-relaxed">
                    Absolutely! Our online subtitle editor allows you to make any changes you need. Edit text, adjust timing, split or merge subtitle segments, and customize styling (font, size, color, position). All changes are made in real-time with instant preview alongside your video.
                  </p>
                </details>

                <details className="bg-white p-6 rounded-xl shadow-md group">
                  <summary className="text-xl font-bold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                    <span>What languages can I translate to?</span>
                    <span className="text-blue-600 text-2xl group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="text-gray-600 mt-4 leading-relaxed">
                    We support over 50 languages including English, Spanish, French, German, Italian, Portuguese, Russian, Chinese (Simplified & Traditional), Japanese, Korean, Arabic, Hindi, Dutch, Polish, Turkish, Swedish, and many more. You can translate a single video into multiple languages simultaneously.
                  </p>
                </details>
              </div>
            </div>
          </section>

          {/* Final CTA Section */}
          <section className="bg-gradient-to-r from-blue-600 to-indigo-600 py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to Go Global? Start Translating Your Videos Today
              </h2>
              <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                Join thousands of content creators who are reaching millions more viewers with subv.ai
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5">
                  Start Free Trial Now
                </button>
                <button className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white/10 transition font-semibold text-lg">
                  Schedule a Demo
                </button>
              </div>
              <p className="text-sm text-blue-100 mt-6">
                ✓ No credit card required  ✓ 3 videos free  ✓ Cancel anytime
              </p>
            </div>
          </section>
        </main>

        <footer className="bg-gray-900 text-gray-400 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <div className="text-2xl font-bold text-white mb-4">subv.ai</div>
                <p className="text-sm">
                  AI-powered video subtitle translation for global content creators.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-4">Product</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="#features" className="hover:text-white transition">Features</a></li>
                  <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
                  <li><a href="#api" className="hover:text-white transition">API</a></li>
                  <li><a href="#integrations" className="hover:text-white transition">Integrations</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-4">Company</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="#about" className="hover:text-white transition">About</a></li>
                  <li><a href="#blog" className="hover:text-white transition">Blog</a></li>
                  <li><a href="#careers" className="hover:text-white transition">Careers</a></li>
                  <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-4">Legal</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="#privacy" className="hover:text-white transition">Privacy Policy</a></li>
                  <li><a href="#terms" className="hover:text-white transition">Terms of Service</a></li>
                  <li><a href="#security" className="hover:text-white transition">Security</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
              <p>&copy; 2025 subv.ai. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
