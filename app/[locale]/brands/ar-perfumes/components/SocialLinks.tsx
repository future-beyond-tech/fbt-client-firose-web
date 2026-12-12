type SocialLinksProps = {
  instagramUrl: string;
};

export default function SocialLinks({ instagramUrl }: Readonly<SocialLinksProps>) {
  return (
    <div className="social-links">
      <a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="instagram-link"
        aria-label="Follow AURÉVA by FIROSE on Instagram"
      >
        Follow on Instagram
      </a>
    </div>
  );
}
