import { useState } from 'react';
import { Pencil, Sun } from 'lucide-react';
import type { ProductItem, QuotationPrefill } from '../types';

interface ProductsSectionProps {
  products: ProductItem[];
  onEnquireProduct: (prefill: QuotationPrefill) => void;
  onOpenAdminProductEdit: (productId: string) => void;
}

function ProductImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0B2859] via-[#103A7E] to-[#14532D] text-white p-6 text-center">
        <Sun className="w-10 h-10 text-[#FACC15] mb-2" />
        <span className="font-display text-sm font-semibold">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
    />
  );
}

export function ProductsSection({
  products,
  onEnquireProduct,
  onOpenAdminProductEdit,
}: ProductsSectionProps) {
  return (
    <section id="products" className="py-20 sm:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#14532D]">Our Solar Products</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
              Complete Solar Hardware &amp; Balance-of-System Equipment
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              From photovoltaic modules and MPPT inverters to galvanized structures, IP65 protection boxes, and UV-resistant DC cabling.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {products.map((product, idx) => (
            <article
              key={product.id}
              className={`group flex flex-col justify-between rounded-xl bg-white border border-slate-200 overflow-hidden hover:border-[#103A7E]/45 transition-colors ${
                idx === 0 ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
              }`}
            >
              <div
                className={`relative overflow-hidden bg-slate-100 ${
                  idx === 0 ? 'aspect-[4/3] lg:aspect-auto lg:col-span-6 lg:h-full' : 'aspect-[4/3]'
                }`}
              >
                <ProductImage src={product.imageUrl} alt={product.name} />
              </div>

              <div
                className={`p-6 sm:p-7 flex flex-col justify-between ${
                  idx === 0 ? 'lg:col-span-6' : ''
                }`}
              >
                <div>
                  <p className="text-xs font-medium text-[#14532D]">
                    {product.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-slate-900">
                    {product.name}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {product.description}
                  </p>

                  {product.specs.length > 0 && (
                    <p className="mt-4 pt-4 border-t border-slate-100 text-xs font-medium text-slate-700 leading-relaxed">
                      {product.specs.join(' · ')}
                    </p>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onEnquireProduct({
                        note: `Product enquiry regarding ${product.name}.`,
                      })
                    }
                    className="text-sm font-semibold text-[#103A7E] hover:text-[#14532D] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Enquire About Product
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenAdminProductEdit(product.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#103A7E] transition-colors cursor-pointer whitespace-nowrap"
                    title={`Edit ${product.name} description or photo in Admin Console`}
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
