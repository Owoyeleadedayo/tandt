// components/Seo.tsx
type Props = { title: string; description: string; path?: string };

const SITE = "https://yourdomain.com";

const Seo = ({ title, description, path = "/" }: Props) => (
  <>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={SITE + path} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={SITE + path} />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
  </>
);

export default Seo;
