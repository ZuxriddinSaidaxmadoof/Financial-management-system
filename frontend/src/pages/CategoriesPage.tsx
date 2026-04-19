import React, { useState } from 'react';
import { useCategories, useCreateCategory, useUpdateCategory, useDeleteCategory } from '@/hooks/useCategories';
import { Plus, PencilLine, Trash2, ShieldAlert } from 'lucide-react';
import ConfirmDialog from '@/components/ConfirmDialog';
import type { Category, TransactionType } from '@/types';

const CategoriesPage: React.FC = () => {
    const { data: categories = [], isLoading } = useCategories();
    const createMutation = useCreateCategory();
    const updateMutation = useUpdateCategory();
    const deleteMutation = useDeleteCategory();

    const [creatingType, setCreatingType] = useState<TransactionType | null>(null);
    const [editingCat, setEditingCat] = useState<Category | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const [formName, setFormName] = useState('');

    const incomes = categories.filter((c) => c.type === 'income');
    const expenses = categories.filter((c) => c.type === 'expense');

    const startCreate = (type: TransactionType) => {
        setCreatingType(type);
        setEditingCat(null);
        setFormName('');
    };

    const startEdit = (cat: Category) => {
        setEditingCat(cat);
        setCreatingType(null);
        setFormName(cat.name);
    };

    const handleCreate = async () => {
        if (!formName.trim() || !creatingType) return;
        try {
            await createMutation.mutateAsync({ name: formName, type: creatingType });
            setCreatingType(null);
            setFormName('');
        } catch { }
    };

    const handleUpdate = async () => {
        if (!formName.trim() || !editingCat) return;
        try {
            await updateMutation.mutateAsync({ id: editingCat.id, dto: { name: formName } });
            setEditingCat(null);
        } catch { }
    };

    const handleDelete = async () => {
        if (deletingId === null) return;
        try {
            await deleteMutation.mutateAsync(deletingId);
            setDeletingId(null);
        } catch { }
    };

    const renderCategoryList = (list: Category[], type: TransactionType) => (
        <div className="card divide-y divide-slate-100">
            <div className="p-4 flex justify-between items-center bg-slate-50/50 rounded-t-xl">
                <h3 className={`text-sm font-semibold ${type === 'income' ? 'text-income-700' : 'text-expense-700'}`}>
                    {type === 'income' ? 'Daromad kategoriyalari' : 'Xarajat kategoriyalari'}
                </h3>
                <button onClick={() => startCreate(type)} className="btn-secondary py-1 px-2 text-xs">
                    <Plus size={14} /> Qo'shish
                </button>
            </div>

            {creatingType === type && (
                <div className="p-4 bg-blue-50/50 flex gap-2 items-center">
                    <input
                        autoFocus
                        type="text"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') handleCreate();
                            if (e.key === 'Escape') setCreatingType(null);
                        }}
                        placeholder="Kategoriya nomi..."
                        className="input py-1 text-sm flex-1"
                    />
                    <button onClick={handleCreate} disabled={createMutation.isPending} className="btn-primary py-1 px-3 text-xs">Saqlash</button>
                    <button onClick={() => setCreatingType(null)} className="btn-secondary py-1 px-3 text-xs">Bekor qilish</button>
                </div>
            )}

            {isLoading ? (
                <div className="p-4 space-y-3">
                    <div className="shimmer h-8 rounded" />
                    <div className="shimmer h-8 rounded" />
                </div>
            ) : list.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500">Kategoriyalar topilmadi.</div>
            ) : (
                list.map((cat) => (
                    <div key={cat.id} className="p-4 flex justify-between items-center hover:bg-slate-50 transition-colors">
                        {editingCat?.id === cat.id ? (
                            <div className="flex-1 flex gap-2 mr-4">
                                <input
                                    autoFocus
                                    type="text"
                                    value={formName}
                                    onChange={(e) => setFormName(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') handleUpdate();
                                        if (e.key === 'Escape') setEditingCat(null);
                                    }}
                                    className="input py-1 text-sm flex-1"
                                />
                                <button onClick={handleUpdate} disabled={updateMutation.isPending} className="btn-primary py-1 px-3 text-xs">Saqlash</button>
                                <button onClick={() => setEditingCat(null)} className="btn-secondary py-1 px-3 text-xs">Bekor qilish</button>
                            </div>
                        ) : (
                            <>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-medium text-slate-800">{cat.name}</span>
                                    {cat.isDefault && (
                                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-500 uppercase">
                                            <ShieldAlert size={10} /> Standart
                                        </span>
                                    )}
                                </div>
                                {!cat.isDefault && (
                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity" style={{ opacity: 1 }}>
                                        <button onClick={() => startEdit(cat)} className="p-1.5 text-slate-400 hover:text-indigo-600 rounded">
                                            <PencilLine size={14} />
                                        </button>
                                        <button onClick={() => setDeletingId(cat.id)} className="p-1.5 text-slate-400 hover:text-expense-600 rounded">
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                ))
            )}
        </div>
    );

    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-xl font-bold text-slate-900">Kategoriyalarni boshqarish</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
                {renderCategoryList(incomes, 'income')}
                {renderCategoryList(expenses, 'expense')}
            </div>

            <ConfirmDialog
                open={deletingId !== null}
                title="Kategoriyani o'chirilsinmi?"
                description="Ushbu kategoriyadagi tranzaksiyalar ta'sir qilishi yoki qayta belgilanmagan bo'lsa yashirinishi mumkin."
                onConfirm={handleDelete}
                onCancel={() => setDeletingId(null)}
                loading={deleteMutation.isPending}
            />
        </div>
    );
};

export default CategoriesPage;
