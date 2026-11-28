import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

type PluginCard = {
  title: string;
  to: string;
  description: string;
};

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();

  // Translated in i18n/<locale>/code.json
  const tagline = translate({
    id: 'homepage.tagline',
    message: 'Documentation for all of my plugins for xTIPP',
    description: 'The tagline below the title of the homepage',
  });

  const plugins: PluginCard[] = [
    {
      title: 'OIDC Login',
      to: '/oidc-login',
      description: translate({
        id: 'homepage.oidc-login.description',
        message:
          'Sign-in and registration through any OpenID Connect provider, such as Google, Twitch or Authentik.',
        description: 'The description of the OIDC Login plugin on the homepage',
      }),
    },
    {
      title: 'REST API',
      to: '/rest-api',
      description: translate({
        id: 'homepage.rest-api.description',
        message:
          'A stateless REST API with Swagger UI for leagues, tips, bonus questions and rankings, authenticated with personal API keys.',
        description: 'The description of the REST API plugin on the homepage',
      }),
    },
  ];

  return (
    <Layout
      title={translate({id: 'homepage.title', message: 'Home', description: 'The page title of the homepage'})}
      description={tagline}>
      <header className={styles.hero}>
        <div className="container">
          <Heading as="h1">{siteConfig.title}</Heading>
          <p className={styles.tagline}>{tagline}</p>
        </div>
      </header>
      <main className="container margin-vert--lg">
        <div className="row">
          {plugins.map((plugin) => (
            <div key={plugin.to} className="col col--6 margin-bottom--lg">
              <Link to={plugin.to} className={styles.card}>
                <Heading as="h2">{plugin.title}</Heading>
                <p>{plugin.description}</p>
              </Link>
            </div>
          ))}
        </div>
      </main>
    </Layout>
  );
}
