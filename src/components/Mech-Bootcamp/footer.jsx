export function Footer() {
  return (
    <footer className="border-t border-gray-200 py-12 pb-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8">
              <svg 
                className="h-full w-full text-purple-600" 
                viewBox="0 0 32 32" 
                fill="currentColor"
              >
                <path d="M16 2L4 8V24L16 30L28 24V8L16 2ZM16 4.5L25.5 9L16 13.5L6.5 9L16 4.5ZM7 11L16 15.5L25 11V22.5L16 27L7 22.5V11Z"/>
                <path d="M12 17L14 19L20 13L22 15L14 23L10 19L12 17Z"/>
              </svg>
            </div>
            <span className="text-sm font-bold text-gray-900">
              Wrench Wise
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="#why"
              className="text-sm text-gray-500 transition-colors hover:text-gray-900"
            >
              Why
            </a>
            <a
              href="#curriculum"
              className="text-sm text-gray-500 transition-colors hover:text-gray-900"
            >
              Curriculum
            </a>
            <a
              href="#projects"
              className="text-sm text-gray-500 transition-colors hover:text-gray-900"
            >
              Projects
            </a>
            <a
              href="#requirements"
              className="text-sm text-gray-500 transition-colors hover:text-gray-900"
            >
              Requirements
            </a>
            <a
              href="#faq"
              className="text-sm text-gray-500 transition-colors hover:text-gray-900"
            >
              FAQ
            </a>
          </div>

          <p className="text-xs text-gray-500">
            &copy; 2026 Wrench Wise. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}