interface AdBannerProps {
  position: "top" | "bottom";
}

const AD_CONFIG = {
  top: {
    href: "https://adsection.tigoy.com/ad001.html",
    src: "https://adsection.tigoy.com/001.png",
    alt: "Advertisement",
  },
  bottom: {
    href: "https://adsection.tigoy.com/ad002.html",
    src: "https://adsection.tigoy.com/002.png",
    alt: "Advertisement",
  },
};

export function AdBanner({ position }: AdBannerProps) {
  const ad = AD_CONFIG[position];
  return (
    <div className="w-full flex justify-center py-3 bg-muted/30 border-y border-border">
      <a
        href={ad.href}
        target="_blank"
        rel="noopener noreferrer sponsored"
        data-ocid={`ad_banner_${position}.link`}
        className="block"
        style={{ maxWidth: "100%" }}
      >
        <img
          src={ad.src}
          alt={ad.alt}
          style={{
            width: "960px",
            height: "200px",
            maxWidth: "100%",
            objectFit: "contain",
            display: "block",
          }}
        />
      </a>
    </div>
  );
}
