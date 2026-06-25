import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowLeft, Play, Code2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const BlogArticleLayout = ({ title, description, sections, simulatorLink, practiceLink }) => {
  return (
    <>
      <Helmet>
        <meta name="google-site-verification" content="tSJu_5N8f-g4aVcW3-Ksx6R6vfuxK8td2u8-6dH4Qkg" />
        <title>{title} - DSA Learning Blog</title>
        <meta name="description" content={description} />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1 py-12">
          <article className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <Link to="/blog" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Link>

            <header className="mb-12 pb-8 border-b">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
                {title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {description}
              </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Table of Contents Sidebar */}
              <aside className="lg:col-span-4 hidden lg:block">
                <div className="sticky top-24 bg-muted/30 rounded-2xl p-6 border">
                  <h3 className="font-semibold text-lg mb-4">Table of Contents</h3>
                  <nav className="space-y-3 text-sm">
                    {sections.map((s) => (
                      <a key={s.id} href={`#${s.id}`} className="block text-muted-foreground hover:text-primary transition-colors">
                        {s.title}
                      </a>
                    ))}
                  </nav>
                </div>
              </aside>

              {/* Main Content */}
              <div className="lg:col-span-8 blog-prose">
                {sections.map((s) => (
                  <section key={s.id} id={s.id}>
                    <h2>{s.title}</h2>
                    {s.content}
                  </section>
                ))}

                {/* Action Buttons */}
                <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
                    <Link to={simulatorLink}>
                      <Play className="w-5 h-5 mr-2" />
                      Try Simulator
                    </Link>
                  </Button>
                  <Button asChild size="lg" className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                    <Link to={practiceLink}>
                      <Code2 className="w-5 h-5 mr-2" />
                      Practice Questions
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </article>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default BlogArticleLayout;