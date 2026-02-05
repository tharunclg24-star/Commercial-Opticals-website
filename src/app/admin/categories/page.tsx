"use client";

import React, { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Plus, Trash2, Camera, Loader2 } from "lucide-react";

interface Category {
    id: number;
    name: string;
    description: string;
    cover_image: string;
}

export default function CategoryManagement() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [pin, setPin] = useState("");
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAdding, setIsAdding] = useState(false);
    const [newCategory, setNewCategory] = useState({ name: "", description: "" });
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    const checkPin = (e: React.FormEvent) => {
        e.preventDefault();
        if (pin === "1234") {
            setIsAuthenticated(true);
            fetchCategories();
        } else {
            alert("Incorrect PIN");
        }
    };

    const fetchCategories = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('categories')
            .select('*')
            .order('name', { ascending: true });

        if (error) {
            console.error(error);
        } else {
            setCategories(data || []);
        }
        setLoading(false);
    };

    const handleAddCategory = async (e: React.FormEvent) => {
        e.preventDefault();
        setUploading(true);
        setMessage(null);

        try {
            let imageUrl = "/categories/eyeglasses_cover.jpg"; // Default placeholder

            if (imageFile) {
                const fileExt = imageFile.name.split('.').pop();
                const fileName = `${Math.random()}.${fileExt}`;
                const filePath = `categories/${fileName}`;

                const { error: uploadError } = await supabase.storage
                    .from('product-images')
                    .upload(filePath, imageFile);

                if (uploadError) throw uploadError;

                const { data: { publicUrl } } = supabase.storage
                    .from('product-images')
                    .getPublicUrl(filePath);

                imageUrl = publicUrl;
            }

            const { error: insertError } = await supabase
                .from('categories')
                .insert([{
                    name: newCategory.name,
                    description: newCategory.description,
                    cover_image: imageUrl
                }]);

            if (insertError) throw insertError;

            setMessage({ type: 'success', text: 'Category added successfully!' });
            setNewCategory({ name: "", description: "" });
            setImageFile(null);
            setIsAdding(false);
            fetchCategories();
        } catch (err: any) {
            console.error(err);
            setMessage({ type: 'error', text: err.message || "Failed to add category" });
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (id: number, name: string) => {
        if (!confirm(`Are you sure you want to delete "${name}"? Products in this category will still exist but might not show up in the grid.`)) return;

        const { error } = await supabase
            .from('categories')
            .delete()
            .eq('id', id);

        if (error) {
            alert("Failed to delete category");
        } else {
            setCategories(categories.filter(c => c.id !== id));
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
                <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg">
                    <div className="text-center">
                        <h2 className="mt-6 text-3xl font-extrabold text-gray-900">Manage Categories</h2>
                        <p className="mt-2 text-sm text-gray-600">Enter Admin PIN</p>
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

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                <div className="mb-8 flex items-center justify-between">
                    <Link href="/admin/products" className="flex items-center text-sm text-gray-600 hover:text-black">
                        <ArrowLeft size={16} className="mr-2" /> Back to Products
                    </Link>
                    <button
                        onClick={() => setIsAdding(!isAdding)}
                        className="inline-flex items-center px-4 py-2 bg-black text-white rounded-lg text-sm font-bold hover:bg-gray-800 transition-colors"
                    >
                        {isAdding ? "Cancel" : <><Plus size={16} className="mr-2" /> Add Category</>}
                    </button>
                </div>

                {isAdding && (
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-10">
                        <h2 className="text-xl font-bold mb-6">New Category</h2>
                        <form onSubmit={handleAddCategory} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Category Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 sm:text-sm"
                                        placeholder="e.g. Aviators, Accessories"
                                        value={newCategory.name}
                                        onChange={e => setNewCategory({ ...newCategory, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Description</label>
                                    <textarea
                                        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 sm:text-sm"
                                        rows={3}
                                        placeholder="Brief description..."
                                        value={newCategory.description}
                                        onChange={e => setNewCategory({ ...newCategory, description: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Cover Photo</label>
                                <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center hover:border-gold transition-colors cursor-pointer relative group">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="absolute inset-0 opacity-0 cursor-pointer"
                                        onChange={e => setImageFile(e.target.files?.[0] || null)}
                                    />
                                    {imageFile ? (
                                        <div className="relative aspect-video rounded-lg overflow-hidden">
                                            <Image
                                                src={URL.createObjectURL(imageFile)}
                                                alt="Preview"
                                                fill
                                                className="object-cover"
                                            />
                                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Camera className="text-white" />
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="py-8 flex flex-col items-center">
                                            <Camera className="text-gray-400 mb-2" size={32} />
                                            <p className="text-xs text-gray-500">Click to upload 8K sharp cover photo</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="md:col-span-2">
                                <button
                                    type="submit"
                                    disabled={uploading}
                                    className="w-full flex justify-center items-center py-3 bg-gold text-white rounded-lg font-bold hover:bg-amber-600 disabled:opacity-50 transition-all shadow-lg shadow-gold/20"
                                >
                                    {uploading ? <Loader2 className="animate-spin mr-2" /> : "Create Category"}
                                </button>
                            </div>
                        </form>
                        {message && (
                            <div className={`mt-4 p-3 rounded-lg text-sm ${message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                                {message.text}
                            </div>
                        )}
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {loading ? (
                        <div className="col-span-full py-20 text-center text-gray-500">Loading categories...</div>
                    ) : (
                        categories.map(cat => (
                            <div key={cat.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group">
                                <div className="relative aspect-[16/9]">
                                    <Image
                                        src={cat.cover_image.startsWith('/') ? cat.cover_image : cat.cover_image}
                                        alt={cat.name}
                                        fill
                                        className="object-cover"
                                    />
                                    <button
                                        onClick={() => handleDelete(cat.id, cat.name)}
                                        className="absolute top-3 right-3 p-2 bg-white/90 rounded-full text-red-500 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                                <div className="p-5">
                                    <h3 className="font-bold text-lg">{cat.name}</h3>
                                    <p className="text-gray-500 text-xs mt-1 line-clamp-2">{cat.description}</p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
