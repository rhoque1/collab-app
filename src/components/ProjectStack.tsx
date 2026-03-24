export default function ProjectStack() {
  const images = [
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop",
    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=250&fit=crop",
    "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=400&h=250&fit=crop",
  ];

  return (
    <div className="relative h-64 w-full flex items-center justify-center overflow-hidden">
      {images.map((img, i) => (
        <div 
          key={i}
          className="absolute rounded-2xl border-4 border-white shadow-2xl transition-all duration-500 hover:-translate-y-4 hover:rotate-0 cursor-pointer"
          style={{
            backgroundImage: `url(${img})`,
            backgroundSize: 'cover',
            width: '280px',
            height: '180px',
            left: `${20 + i * 15}%`,
            zIndex: i,
            transform: `rotate(${i % 2 === 0 ? -5 : 5}deg) translateY(${i * 10}px)`,
          }}
        />
      ))}
    </div>
  );
}