import { Link } from 'react-router-dom';

const Landing = () => {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative overflow-hidden">
                <div className="max-w-6xl mx-auto px-4 py-20">
                    <div className="text-center">
                        {/* Animated Icon */}
                        <div className="mb-8 inline-block animate-float">
                            <div className="text-8xl">✉️</div>
                        </div>

                        {/* Main Tagline */}
                        <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 animate-slide-up">
                            <span className="gradient-text">
                                Send a message
                            </span>
                            <br />
                            <span className="text-gray-700">
                                to your future self
                            </span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-2xl mx-auto animate-fade-in">
                            A calm space to reflect, dream, and connect with who you'll become.
                            <br />
                            Write today. Receive tomorrow.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
                            <Link to="/auth" className="btn-primary text-lg">
                                Start Your Journey
                            </Link>
                            <a href="#features" className="btn-secondary text-lg">
                                Learn More
                            </a>
                        </div>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-20 left-10 w-72 h-72 bg-lavender-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-72 h-72 bg-sky-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 bg-white/40">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-display font-bold text-center mb-16 gradient-text">
                        How It Works
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="card text-center hover:scale-105 transition-transform">
                            <div className="text-5xl mb-4">✍️</div>
                            <h3 className="text-2xl font-semibold mb-3 text-gray-800">
                                Write Your Message
                            </h3>
                            <p className="text-gray-600">
                                Pour your heart into a letter. Share your dreams, goals, or simply say hello to your future self.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="card text-center hover:scale-105 transition-transform" style={{ animationDelay: '0.1s' }}>
                            <div className="text-5xl mb-4">📅</div>
                            <h3 className="text-2xl font-semibold mb-3 text-gray-800">
                                Choose a Date
                            </h3>
                            <p className="text-gray-600">
                                Pick any date in the future. A month, a year, or even further. The choice is yours.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="card text-center hover:scale-105 transition-transform" style={{ animationDelay: '0.2s' }}>
                            <div className="text-5xl mb-4">📬</div>
                            <h3 className="text-2xl font-semibold mb-3 text-gray-800">
                                Receive via Email
                            </h3>
                            <p className="text-gray-600">
                                When the time comes, your message will arrive in your inbox like a gift from the past.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Emotional Section */}
            <section className="py-20">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <blockquote className="text-3xl md:text-4xl font-display font-medium text-gray-700 italic mb-6">
                        "The best time to plant a tree was 20 years ago.
                        <br />
                        The second best time is now."
                    </blockquote>
                    <p className="text-lg text-gray-600 mb-8">
                        Start a conversation with your future. You'll be grateful you did.
                    </p>
                    <Link to="/auth" className="btn-primary text-lg">
                        Begin Now
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Landing;
