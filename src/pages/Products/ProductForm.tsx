// src/pages/Products/ProductForm.tsx

import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ArrowLeft, Plus, X } from "lucide-react";
import { RootState } from "../../store";
import { createProduct, updateProduct } from "../../store/slices/productsSlice";
import { showToast } from "../../store/slices/toastSlice";
import { Button } from "../../components/common";
import { Product, Variant } from "../../types/models";

interface ProductFormProps {
  mode: "create" | "edit";
}

const ProductForm: React.FC<ProductFormProps> = ({ mode }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { products } = useSelector((state: RootState) => state.products);

  const existingProduct =
    mode === "edit" ? products.find((p) => p.id === id) : null;

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: 0,
    category: "",
    stock: 0,
    images: [""],
    rating: 0,
    reviews: 0,
  });

  const [variants, setVariants] = useState<Variant[]>([]);

  useEffect(() => {
    if (existingProduct) {
      setFormData({
        title: existingProduct.title,
        description: existingProduct.description || "",
        price: existingProduct.price,
        category: existingProduct.category || "",
        stock: existingProduct.stock,
        images: existingProduct.images || [""],
        rating: existingProduct.rating || 0,
        reviews: existingProduct.reviews || 0,
      });
      setVariants(existingProduct.variants || []);
    }
  }, [existingProduct]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || formData.price <= 0 || formData.stock < 0) {
      dispatch(
        showToast({
          message: "Please fill in all required fields",
          type: "error",
        })
      );
      return;
    }

    const productData: Omit<Product, "id"> = {
      ...formData,
      images: formData.images.filter((img) => img.trim() !== ""),
      variants: variants.filter(
        (v) => v.type && v.options && v.options.length > 0
      ),
    };

    if (mode === "create") {
      dispatch(createProduct(productData) as any);
      dispatch(
        showToast({ message: "Product created successfully", type: "success" })
      );
    } else if (existingProduct) {
      dispatch(
        updateProduct({ ...productData, id: existingProduct.id }) as any
      );
      dispatch(
        showToast({ message: "Product updated successfully", type: "success" })
      );
    }

    navigate("/products");
  };

  const addImageField = () => {
    setFormData({ ...formData, images: [...formData.images, ""] });
  };

  const updateImageField = (index: number, value: string) => {
    const newImages = [...formData.images];
    newImages[index] = value;
    setFormData({ ...formData, images: newImages });
  };

  const removeImageField = (index: number) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      images: newImages.length > 0 ? newImages : [""],
    });
  };

  const addVariant = () => {
    setVariants([...variants, { type: "", options: [] }]);
  };

  const updateVariant = (index: number, field: keyof Variant, value: any) => {
    const newVariants = [...variants];
    newVariants[index] = { ...newVariants[index], [field]: value };
    setVariants(newVariants);
  };

  const removeVariant = (index: number) => {
    setVariants(variants.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/products")}
          className="p-2 hover:bg-gray-100 rounded transition"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-bold text-gray-800">
          {mode === "create" ? "Create Product" : "Edit Product"}
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow p-6 space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <input
              type="text"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g., Electronics, Clothing"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price ($) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={formData.price}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  price: parseFloat(e.target.value) || 0,
                })
              }
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stock Quantity <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              min="0"
              value={formData.stock}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  stock: parseInt(e.target.value) || 0,
                })
              }
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rating (0-5)
            </label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="5"
              value={formData.rating}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  rating: parseFloat(e.target.value) || 0,
                })
              }
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Number of Reviews
            </label>
            <input
              type="number"
              min="0"
              value={formData.reviews}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  reviews: parseInt(e.target.value) || 0,
                })
              }
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            rows={4}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Enter product description..."
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Product Images (URLs)
            </label>
            <button
              type="button"
              onClick={addImageField}
              className="text-blue-600 hover:text-blue-700 text-sm flex items-center gap-1"
            >
              <Plus size={16} /> Add Image
            </button>
          </div>
          <div className="space-y-2">
            {formData.images.map((img, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="url"
                  value={img}
                  onChange={(e) => updateImageField(index, e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
                {formData.images.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeImageField(index)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                  >
                    <X size={20} />
                  </button>
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Add URLs to product images. First image will be the primary image.
          </p>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Product Variants
            </label>
            <button
              type="button"
              onClick={addVariant}
              className="text-blue-600 hover:text-blue-700 text-sm flex items-center gap-1"
            >
              <Plus size={16} /> Add Variant
            </button>
          </div>
          <div className="space-y-4">
            {variants.map((variant, index) => (
              <div key={index} className="border rounded-lg p-4 space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={variant.type || ""}
                    onChange={(e) =>
                      updateVariant(index, "type", e.target.value)
                    }
                    placeholder="Variant Type (e.g., Size, Color)"
                    className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeVariant(index)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                  >
                    <X size={20} />
                  </button>
                </div>
                <input
                  type="text"
                  value={(variant.options || []).join(", ")}
                  onChange={(e) =>
                    updateVariant(
                      index,
                      "options",
                      e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean)
                    )
                  }
                  placeholder="Options (comma-separated, e.g., Small, Medium, Large)"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            ))}
            {variants.length === 0 && (
              <p className="text-sm text-gray-500 text-center py-4">
                No variants added. Click "Add Variant" to add size, color, or
                other options.
              </p>
            )}
          </div>
        </div>

        <div className="flex gap-3 pt-4 border-t">
          <Button type="submit" variant="primary" size="lg">
            {mode === "create" ? "Create Product" : "Update Product"}
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="lg"
            onClick={() => navigate("/products")}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
