import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SEO from '@/components/SEO.jsx';
import { Button } from '@/components/ui/button';

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <meta name="google-site-verification" content="tSJu_5N8f-g4aVcW3-Ksx6R6vfuxK8td2u8-6dH4Qkg" />
      </Helmet>
      <SEO 
        title="About DSA Visualizer | Our Educational Mission"
        description="Learn about the DSA Visualizer project, our mission to make complex algorithms visual, and how we help developers and students master computer science concepts."
        url="https://dsasimulator.com/about"
      />
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 py-16 lg:py-24 container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-8 tracking-tight text-balance">About DSA Visualizer</h1>
          
          <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground">

            <h2 className="text-3xl font-bold text-white mt-10 mb-4">Welcome to DSA Visualizer</h2>

            <p>
              DSA Visualizer is an educational platform dedicated to helping students learn
              Data Structures and Algorithms through interactive visualizations, theory
              explanations, coding practice, and step-by-step demonstrations.
            </p>

            <p>
              Our mission is to make complex DSA concepts easier to understand by
              transforming traditional textbook learning into an engaging and visual
              experience.
            </p>

            <h2 className="text-3xl font-bold text-white mt-10 mb-4">Why DSA Visualizer?</h2>

            <p>
              Many students struggle to understand how algorithms and data structures work
              internally. While books and videos explain concepts, they often fail to show
              the actual execution process.
            </p>

            <p>
              DSA Visualizer was created to bridge this gap by providing interactive
              simulations that allow learners to visualize how algorithms operate in real
              time.
            </p>

            <p>
              Instead of simply memorizing concepts, students can observe how data moves,
              how algorithms process information, and how different approaches affect
              performance.
            </p>

            <h2 className="text-3xl font-bold text-white mt-10 mb-4">What We Offer</h2>

            <h2 className="text-2xl font-bold text-white mt-10 mb-4 flex items-center gap-3">
              <span className="w-2 h-2 bg-white rounded-full"></span>
              Interactive Algorithm Visualizations
            </h2>

            <p>
              Our platform provides visual demonstrations of popular Data Structures and
              Algorithms, helping learners understand concepts through practical
              observation rather than theory alone.
            </p>

            <h2 className="text-2xl font-bold text-white mt-10 mb-4 flex items-center gap-3">
              <span className="w-2 h-2 bg-white rounded-full"></span>Comprehensive Theory Sections</h2>

            <p>
              Each topic includes detailed explanations designed to build strong
              conceptual foundations before moving on to implementation and problem
              solving.
            </p>

            <h2 className="text-2xl font-bold text-white mt-10 mb-4 flex items-center gap-3">
              <span className="w-2 h-2 bg-white rounded-full"></span>Coding Practice</h2>

            <p>
              Students can strengthen their understanding by applying concepts through
              coding exercises and practice problems.
            </p>

            <h2 className="text-2xl font-bold text-white mt-10 mb-4 flex items-center gap-3">
              <span className="w-2 h-2 bg-white rounded-full"></span>Interview Preparation Support</h2>

            <p>
              The platform covers many of the topics commonly asked in technical
              interviews, helping students prepare for placements, internships, and
              software engineering roles.
            </p>

            <h2 className="text-2xl font-bold text-white mt-10 mb-4 flex items-center gap-3">
              <span className="w-2 h-2 bg-white rounded-full"></span>Structured Learning Path</h2>

            <p>
              Topics are organized to support progressive learning, allowing beginners and
              intermediate learners to improve their DSA skills systematically.
            </p>

            <h2 className="text-3xl font-bold text-white mt-10 mb-4">Our Goal</h2>

            <p>
              Our goal is to make quality DSA education accessible to everyone.
            </p>

            <p>
              We believe that learning algorithms should not feel intimidating. By
              combining theory, visualization, and practice in a single platform, we aim
              to help students gain confidence and develop strong problem-solving skills.
            </p>

            <h2 className="text-3xl font-bold text-white mt-10 mb-4">Who Can Use DSA Visualizer?</h2>

            <p>
              DSA Visualizer is designed for:
            </p>

            <ul className="list-disc pl-8 my-4 space-y-2">
              <li>College students learning Data Structures and Algorithms</li>
              <li>Beginners starting their programming journey</li>
              <li>Competitive programming enthusiasts</li>
              <li>Placement and interview candidates</li>
              <li>Self-learners looking to strengthen problem-solving skills</li>
              <li>Anyone interested in understanding how algorithms work</li>
            </ul>

            <h2 className="text-3xl font-bold text-white mt-10 mb-4">Educational Purpose</h2>

            <p>
              DSA Visualizer is intended solely for educational and learning purposes.
            </p>

            <p>
              While we strive to provide accurate explanations, visualizations, and
              examples, users are encouraged to verify information independently and
              consult additional resources when necessary.
            </p>

            <h2 className="text-3xl font-bold text-white mt-10 mb-4">Continuous Improvement</h2>

            <p>
              We continuously work to improve our platform by adding new topics,
              enhancing visualizations, improving explanations, and expanding learning
              resources to better serve students and learners worldwide.
            </p>

            <h2 className="text-3xl font-bold text-white mt-10 mb-4">Contact Us</h2>

            <p>
              We value feedback, suggestions, and questions from our users.
            </p>

            <p>
              If you would like to contact us, please reach out at:
            </p>

            <p>
              <strong className="text-white text-xl font-bold">
                dsasimulator@gmail.com
              </strong>
            </p>

            <p>
              Thank you for being a part of the DSA Visualizer learning community.
            </p>
            <div className="bg-muted/50 p-8 rounded-2xl border text-center mt-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Ready to level up your engineering skills?</h2>
              <p className="mb-8">Dive into our interactive modules and start understanding algorithms intuitively.</p>
              <Button asChild size="lg">
                <Link to="/sorting-algorithm-visualizer">Explore Visualizers</Link>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AboutPage;