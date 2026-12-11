import type { Metadata } from "next";
import "./globals.css";
import "../../css/style.css";
import "../../css/animations.css";
import "../../css/responsive.css";
import { CartProvider } from "@/components/providers/CartProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";

export const metadata: Metadata = {
  title: "Tanya Harris | Award-Winning Author, Speaker, Advocate & Founder",
  description:
    "Official website of Tanya Harris — award-winning author of 'Journey of the Heart: Should I Stay, or Should I Go?', inspirational public speaker, advocate, and founder of The Trevon Harris Organization (Be-Lieve).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                function clean(node) {
                  if (node && node.nodeType === 1) {
                    if (node.hasAttribute('bis_skin_checked')) node.removeAttribute('bis_skin_checked');
                    node.querySelectorAll && node.querySelectorAll('[bis_skin_checked]').forEach(function(el) {
                      el.removeAttribute('bis_skin_checked');
                    });
                  }
                }
                if (typeof MutationObserver !== 'undefined') {
                  var obs = new MutationObserver(function(mutations) {
                    for (var i = 0; i < mutations.length; i++) {
                      var m = mutations[i];
                      if (m.type === 'attributes' && m.attributeName === 'bis_skin_checked') {
                        m.target.removeAttribute('bis_skin_checked');
                      } else if (m.addedNodes) {
                        for (var j = 0; j < m.addedNodes.length; j++) clean(m.addedNodes[j]);
                      }
                    }
                  });
                  obs.observe(document.documentElement, { attributes: true, attributeFilter: ['bis_skin_checked'], childList: true, subtree: true });
                  setTimeout(function() { obs.disconnect(); }, 5000);
                }
              })();
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <CartProvider>
          <Navbar />
          <CartDrawer />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
