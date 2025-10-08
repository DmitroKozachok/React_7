import { useState } from "react";
import type { IProductItem } from "../../services/types.ts";
import { Link } from "react-router";
import { APP_ENV } from "../../env";

const CardWithVariants = ({ product }: { product: IProductItem }) => {
    const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);

    const handleVariantChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedSizeName = e.target.value;
        const variant = product.variants.find(
            (v) => v.productSize.name === selectedSizeName
        );
        setSelectedVariant(variant!);
    };

    return (
        <div className="bg-gradient-to-b from-orange-50 to-white rounded-2xl shadow-lg overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300 border border-orange-100">

            <div className="relative group">
                <img
                    src={`${APP_ENV.IMAGES_800_URL}${selectedVariant.productImages[0]?.name}`}
                    alt={product.name}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                />


                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent group-hover:from-black/20 transition-all duration-300" />
            </div>


            <div className="flex flex-col flex-1 p-5">
                <h2 className="text-lg font-semibold text-gray-800 mb-2 truncate">
                    {product.name}
                </h2>

                <select
                    className="mb-3 p-2 rounded-lg border border-orange-300 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
                    value={selectedVariant.productSize.name}
                    onChange={handleVariantChange}
                >
                    {product.variants.map((variant) => (
                        <option key={variant.id} value={variant.productSize.name}>
                            {variant.productSize?.name} • {variant.weight} г — {variant.price} ₴
                        </option>
                    ))}
                </select>

                <p className="text-sm text-gray-600 mb-5 leading-snug line-clamp-2">
                    {product.productIngredients.slice(0, 5).map((ing, index, arr) => (
                        <span key={index}>
              {ing.name}
                            {index < arr.length - 1 ? ", " : ""}
            </span>
                    ))}
                    {product.productIngredients.length > 5 && " та інші..."}
                </p>


                <div className="mt-auto flex justify-between items-center border-t border-orange-200 pt-4">
          <span className="text-xl font-bold text-orange-600">
            {selectedVariant.price} ₴
          </span>
                    <Link
                        to={`/products/${product.category.slug}/${product.slug}?variant=${selectedVariant.id}`}
                        className="bg-orange-500 text-white px-5 py-2 rounded-lg font-medium hover:bg-orange-600 transition-transform transform hover:scale-105 shadow-md"
                    >
                        Переглянути
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CardWithVariants;
