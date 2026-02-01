import { metadata as poemMetadata } from '../../../content/poems';

const downloads = [
  {
    title: 'PDF Collection',
    description: 'Print-ready art book with all 12 poems and artworks',
    href: '/downloads/ekphrasis-collection.pdf',
    icon: '📖',
  },
  {
    title: 'HTML Bundle',
    description: 'Self-contained interactive carousel for offline viewing',
    href: '/downloads/ekphrasis-bundle.zip',
    icon: '📦',
  },
  {
    title: 'Private Carousel',
    description: 'Full interactive experience with all 12 poems',
    href: '/?access=full',
    icon: '🎭',
  },
];

export default function DeliveryPage() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-8 py-16"
      style={{ backgroundColor: '#F5F0E8', color: '#2A1810' }}
    >
      <div className="max-w-lg w-full text-center">
        {/* Header */}
        <div className="w-20 h-px mx-auto mb-10" style={{ backgroundColor: '#D4A574' }} />
        <h1 className="font-playfair text-display-lg leading-tight mb-3">
          Thank You
        </h1>
        <p className="font-playfair text-xl mb-2">
          {poemMetadata.title}
        </p>
        <p className="font-garamond italic text-lg opacity-60 mb-12">
          Your collection is ready
        </p>

        {/* Download cards */}
        <div className="space-y-5 mb-14">
          {downloads.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="block text-left px-6 py-5 transition-colors duration-200"
              style={{
                border: '1px solid #D4A574',
                backgroundColor: 'transparent',
              }}
            >
              <div className="flex items-start gap-4">
                <span className="text-2xl" aria-hidden="true">{item.icon}</span>
                <div>
                  <h2 className="font-source text-sm tracking-wider uppercase mb-1" style={{ color: '#2A1810' }}>
                    {item.title}
                  </h2>
                  <p className="font-garamond text-base opacity-60">
                    {item.description}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Footer link */}
        <a
          href="/"
          className="font-source text-xs tracking-wider uppercase opacity-50 hover:opacity-80 transition-opacity"
          style={{ color: '#2A1810' }}
        >
          Return to carousel
        </a>
      </div>
    </div>
  );
}
