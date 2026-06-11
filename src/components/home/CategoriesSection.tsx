import Link from 'next/link';
import { CATEGORIES } from '@/lib/utils';

export default function CategoriesSection() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold text-gray-900 sm:text-4xl">
            Shop by Category
          </h2>
          <div className="section-divider mt-4" />
          <p className="mt-4 text-lg text-gray-600">
            Everything your little ones need, all in one place
          </p>
        </div>

        {/* Category grid */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.id}`}
              className="glass card-hover flex flex-col items-center justify-center gap-3 rounded-2xl px-4 py-8 text-center"
            >
              <span className="text-4xl">{category.icon}</span>
              <span className="font-display text-sm font-semibold text-gray-800">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
