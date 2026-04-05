export default function Logo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="logo-gradient" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4F46E5" /> {/* Indigo-600 */}
          <stop offset="50%" stopColor="#9333EA" /> {/* Purple-600 */}
          <stop offset="100%" stopColor="#2563EB" /> {/* Blue-600 */}
        </linearGradient>
      </defs>
      <path 
        d="M12 0C12 0 13.5 8.5 22 12C13.5 15.5 12 24 12 24C12 24 10.5 15.5 2 12C10.5 8.5 12 0 12 0Z" 
        fill="url(#logo-gradient)"
      />
      <path 
        d="M12 4C12 4 12.8 9.2 18 11.5C12.8 13.8 12 19 12 19C12 19 11.2 13.8 6 11.5C11.2 9.2 12 4 12 4Z" 
        fill="white"
        fillOpacity="0.2"
      />
    </svg>
  );
}
