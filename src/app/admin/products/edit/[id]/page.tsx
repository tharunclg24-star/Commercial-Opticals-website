"use client";

import React, { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import { useStore } from "@/context/StoreContext";

export default function EditProductPage() {
    const router = useRouter();
    const { categories } = useStore();
    const params = useParams();
    const id = params?.id;

    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [pin, setPin] = useState("");

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        description: "",
        frameType: "Eyeglasses",
        imagePath: "",
        is_category_cover: false
    });
    const [imageFile, setImageFile] = useState<File | null>(null);

    // Initial Fetch
    useEffect(() => {
        if (isAuthenticated && id) {
            fetchProduct(id as string);
        }
    }, [isAuthenticated, id]);

    const fetchProduct = async (productId: string) => {
        setFetching(true);
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .eq('id', productId)
            .single();

        if (error) {
            console.error(error);
            setMessage({ type: 'error', text: "Failed to fetch product details" });
        } else if (data) {
            setFormData({
                name: data.name,
                price: data.price.toString(),
                description: data.description,
                frameType: data.frameType,
                imagePath: data.imagePath,
                is_category_cover: data.is_category_cover || false
            });
        }
        setFetching(false);
    };

    const checkPin = (e: React.FormEvent) => {
        e.preventDefault();
        if (pin === "1234") {
            setIsAuthenticated(true);
        } else {
            alert("Incorrect PIN");
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target as HTMLInputElement;
        const finalValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
        setFormData(prev => ({ ...prev, [name]: finalValue }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setImageFile(e.target.files[0]);
        }
    };

    const uploadImage = async (file: File) => {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `products/${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('product-images')
            .upload(filePath, file);

        if (uploadError) {
            throw uploadError;
        }

        const { data } = supabase.storage
            .from('product-images')
            .getPublicUrl(filePath);

        return data.publicUrl;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        try {
            let finalImageUrl = formData.imagePath;

            // 1. Upload New Image if selected
            if (imageFile) {
                finalImageUrl = await uploadImage(imageFile);
            }

            // 2. Update Database
            const { error: updateError } = await supabase
                .from('products')
                .update({
                    name: formData.name,
                    price: parseFloat(formData.price),
                    description: formData.description,
                    frameType: formData.frameType,
                    imagePath: finalImageUrl,
                    is_category_cover: formData.is_category_cover
                })
                .eq('id', id);

            if (updateError) throw updateError;

            setMessage({ type: 'success', text: 'Product updated successfully!' });

        } catch (err: any) {
            console.error(err);
            setMessage({ type: 'error', text: err.message || "Failed to update product" });
        } finally {
            setLoading(false);
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
                <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg">
                    <div className="text-center">
                        <h2 className="mt-6 text-3xl font-extrabold text-gray-900">Admin Access</h2>
                        <p className="mt-2 text-sm text-gray-600">Enter PIN to edit product</p>
                    </div>
                    <form className="mt-8 space-y-6" onSubmit={checkPin}>
                        <input
                            type="password"
                            required
                            className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-amber-500 focus:border-amber-500 focus:z-10 sm:text-sm"
                            placeholder="Enter PIN"
                            value={pin}
                            onChange={(e) => setPin(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
                        >
                            Access
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    if (fetching) {
        return <div className="min-h-screen flex items-center justify-center">Loading product...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg">
                <div className="mb-8 flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Edit Product</h1>
                        <p className="mt-2 text-gray-600">Update product details</p>
                    </div>
                    <Link href="/admin/products" className="text-sm text-amber-600 hover:text-amber-500">
                        &larr; Back to Dashboard
                    </Link>
                </div>

                {message && (
                    <div className={`p-4 mb-6 rounded-md ${message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Product Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Product Name</label>
                        <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleInputChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-amber-500 focus:border-amber-500 sm:text-sm"
                        />
                    </div>

                    {/* Price */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Price (INR)</label>
                        <input
                            type="number"
                            name="price"
                            required
                            min="0"
                            value={formData.price}
                            onChange={handleInputChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-amber-500 focus:border-amber-500 sm:text-sm"
                        />
                    </div>

                    {/* Frame Type */}
                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <label className="block text-sm font-medium text-gray-700">Category</label>
                            <Link href="/admin/categories" className="text-xs text-amber-600 hover:underline">Manage Categories</Link>
                        </div>
                        <select
                            name="frameType"
                            required
                            value={formData.frameType}
                            onChange={handleInputChange}
                            className="mt-1 block w-full bg-white border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-amber-500 focus:border-amber-500 sm:text-sm"
                        >
                            {categories.map(cat => (
                                <option key={cat.id} value={cat.name}>{cat.name}</option>
                            ))}
                        </select>
                    </div>

                    {/* Category Cover */}
                    <div className="flex items-center">
                        <input
                            id="is_category_cover"
                            name="is_category_cover"
                            type="checkbox"
                            checked={formData.is_category_cover}
                            onChange={handleInputChange}
                            className="h-4 w-4 text-gold focus:ring-amber-500 border-gray-300 rounded"
                        />
                        <label htmlFor="is_category_cover" className="ml-2 block text-sm text-gray-700">
                            Set as category cover image (This image will represent the category on home page)
                        </label>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea
                            name="description"
                            rows={3}
                            required
                            value={formData.description}
                            onChange={handleInputChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-amber-500 focus:border-amber-500 sm:text-sm"
                        />
                    </div>

                    {/* Image Upload */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Product Image</label>

                        {formData.imagePath && (
                            <div className="mt-2 mb-4">
                                <p className="text-xs text-gray-500 mb-1">Current Image:</p>
                                <div className="relative h-32 w-32 rounded-md overflow-hidden border border-gray-200">
                                    <Image
                                        src={formData.imagePath.startsWith('http') ? formData.imagePath : `/${formData.imagePath}`}
                                        alt="Current"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        )}

                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:border-amber-500 transition-colors">
                            <div className="space-y-1 text-center">
                                <svg
                                    className="mx-auto h-12 w-12 text-gray-400"
                                    stroke="currentColor"
                                    fill="none"
                                    viewBox="0 0 48 48"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                                        strokeWidth={2}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                                <div className="flex text-sm text-gray-600">
                                    <label
                                        htmlFor="file-upload"
                                        className="relative cursor-pointer bg-white rounded-md font-medium text-amber-600 hover:text-amber-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-amber-500"
                                    >
                                        <span>Upload new image</span>
                                        <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleImageChange} accept="image/*" />
                                    </label>
                                    <p className="pl-1">to replace current one</p>
                                </div>
                                {imageFile && (
                                    <p className="text-sm text-amber-600 font-semibold mt-2">Selected: {imageFile.name}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500'}`}
                        >
                            {loading ? 'Updating Product...' : 'Update Product'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
