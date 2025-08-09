'use client';

import { useEffect, useState, useCallback } from 'react';
import DashboardLayout from '@/components/dashboard-layout';
import { PropertyList } from '@/components/property-list';
import { PropertyForm } from '@/components/property-form';
import { PropertyFilters } from '@/components/property-filters';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { propertiesApi } from '@/lib/api';
import { Property, PropertyFilters as Filters } from '@/types/property';
import { Plus, RefreshCw } from 'lucide-react';

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<Filters>({});
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchProperties = useCallback(async (page: number = 1, newFilters?: Filters) => {
    try {
      setLoading(true);
      const response = await propertiesApi.getAll(newFilters || filters, page);
      setProperties(response.data.data);
      setCurrentPage(response.data.current_page);
      setTotalPages(response.data.last_page);
    } catch (error) {
      console.error('Failed to fetch properties:', error);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  const handleFilterChange = (newFilters: Filters) => {
    setFilters(newFilters);
    setCurrentPage(1);
    fetchProperties(1, newFilters);
  };

  const handlePropertySaved = () => {
    setDialogOpen(false);
    setEditingProperty(null);
    fetchProperties(currentPage);
  };

  const handleEdit = (property: Property) => {
    setEditingProperty(property);
    setDialogOpen(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await propertiesApi.delete(id);
      fetchProperties(currentPage);
    } catch (error) {
      console.error('Failed to delete property:', error);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Properties</h1>
          <div className="flex space-x-2">
            <Button
              onClick={() => fetchProperties(currentPage)}
              variant="outline"
              size="sm"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh
            </Button>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={() => setEditingProperty(null)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Property
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingProperty ? 'Edit Property' : 'Add New Property'}
                  </DialogTitle>
                </DialogHeader>
                <PropertyForm
                  property={editingProperty}
                  onSaved={handlePropertySaved}
                  onCancel={() => {
                    setDialogOpen(false);
                    setEditingProperty(null);
                  }}
                />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Filters */}
        <PropertyFilters onFiltersChange={handleFilterChange} />

        {/* Properties List */}
        <PropertyList
          properties={properties}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => {
            setCurrentPage(page);
            fetchProperties(page);
          }}
        />
      </div>
    </DashboardLayout>
  );
}