const CONTRACT = "0xA1B2C3D4E5F6789012345678ABCDEF0123456789";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="container text-center space-y-6">
        {/* Social */}
        <div className="flex items-center justify-center gap-6">
          <a
            href="#"
            className="font-display text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
          >
            Twitter / X
          </a>
          <span className="text-border">|</span>
          <a
            href="#"
            className="font-display text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
          >
            Telegram
          </a>
        </div>

        {/* Contract */}
        <p className="font-body text-xs text-muted-foreground break-all">
          CA: {CONTRACT}
        </p>

        {/* Tagline */}
        <p className="font-display text-lg font-bold text-primary text-glow-green">
          CAFFEINE IS LIQUIDITY.
        </p>

        <p className="font-body text-xs text-muted-foreground">
          © 2026 Hippo Bean. Not financial advice. DYOR. 🦛☕
        </p>
      </div>
    </footer>
  );
};

export default Footer;
