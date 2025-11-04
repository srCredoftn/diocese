interface SectionHeaderProps {
  badge: string;
  title: string;
  description?: string;
  centered?: boolean;
}

export function SectionHeader({ badge, title, description, centered = true }: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <div className={`inline-block px-4 py-2 bg-[#e8f4f8] text-[#2596be] rounded-full text-sm mb-4 shadow-sm border border-[#2596be]/20`}>
        {badge}
      </div>
      <h2 className="text-4xl lg:text-5xl text-[#2596be] mb-4">
        {title}
      </h2>
      {description && (
        <p className={`text-gray-600 ${centered ? 'max-w-2xl mx-auto' : 'max-w-2xl'}`}>
          {description}
        </p>
      )}
    </div>
  );
}
