import React, { Suspense, lazy, useEffect } from 'react';
import { HashRouter as Router, Switch, Route, Link, useLocation } from 'react-router-dom';

import './App.css';

import ScrollPortfolio from './components/ScrollPortfolio';
import ScrollIndicator from './components/ScrollIndicator';
import ScrollProgress from './components/ScrollProgress';

const BlogList = lazy(() => import('./components/BlogList'));
const BlogPost = lazy(() => import('./components/BlogPost'));
const Resume = lazy(() => import('./components/Resume'));

const ROUTE_TITLES = {
  '/': 'Hari Narayana Batta - Software Engineer Portfolio',
  '/blog': 'Blog | Hari Narayana Batta',
  '/resume': 'Resume | Hari Narayana Batta',
};

const RouteEffects = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (ROUTE_TITLES[pathname]) {
      document.title = ROUTE_TITLES[pathname];
    } else if (!pathname.startsWith('/blog/')) {
      document.title = 'Page Not Found | Hari Narayana Batta';
    }
  }, [pathname]);

  return null;
};

const NotFound = () => (
  <div className="container not-found-page">
    <h1>Page Not Found</h1>
    <p>The page you are looking for does not exist.</p>
    <Link to="/" className="back-home-link">
      ← Back to Home
    </Link>
  </div>
);

const App = () => (
  <Router>
    <RouteEffects />
    <main>
      <Suspense fallback={<div className="container loading-fallback">Loading...</div>}>
        <Switch>
          <Route exact path="/">
            <ScrollProgress />
            <ScrollIndicator />
            <ScrollPortfolio />
          </Route>
          <Route exact path="/blog">
            <BlogList />
          </Route>
          <Route path="/blog/:slug">
            <BlogPost />
          </Route>
          <Route exact path="/resume">
            <Resume />
          </Route>
          <Route path="*">
            <NotFound />
          </Route>
        </Switch>
      </Suspense>
    </main>
  </Router>
);

export default App;
