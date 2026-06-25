import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const NotFoundPage = () => {
  return (
    <>
      <Helmet>
        <meta name="google-site-verification" content="tSJu_5N8f-g4aVcW3-Ksx6R6vfuxK8td2u8-6dH4Qkg" />
        <title>404 - Page Not Found | DSA Visualizer</title>
        <meta name="description" content="The page you are looking for could not be found." />
      </Helmet>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-4 text-center">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-8">
            <Search className="w-12 h-12 text-muted-foreground" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Oops! Page Not Found</h1>
          <p className="text-xl text-muted-foreground max-w-md mb-8">
            We couldn't find the algorithm or data structure you're looking for. It might have been moved or doesn't exist.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg">
              <Link to="/"><Home className="w-4 h-4 mr-2" /> Return Home</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/sorting-algorithm-visualizer">Try Sorting Visualizer</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default NotFoundPage;